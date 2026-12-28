package cl.mochadinos.juego;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.Context;
import android.graphics.Color;
import android.net.Uri;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.provider.Settings;
import android.view.Display;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.util.Collections;
import org.json.JSONException;
import org.json.JSONObject;

/** Muestra el juego, que viene completo dentro de la app. Solo usa internet para buscar una versión nueva; para jugar en la misma Wi-Fi usa la red de la casa. */
public class Juego extends Activity {
  /* Dirección reservada por Google para archivos internos. No cambiarla: la partida guardada depende de ella. */
  private static final String CASA = "https://appassets.androidplatform.net/";
  /* lo único de internet que se permite: preguntar por la última versión y bajarla. Es la misma dirección de src/programa.js y pc/principal.js */
  private static final String BAJADAS = "https://raw.githubusercontent.com/fdoahch-glitch/dino-crasher/HEAD/descargas/";
  private WebView web;
  private long atras = -10000;
  private int caidas;
  private boolean permiso;
  private volatile File bajado;
  private final Red red = new Red();
  private WifiManager.MulticastLock avisos;
  private WifiManager.WifiLock veloz;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(p);
    }
    rapida();
    abre();
    if (motor() < 99) avisa("Tu celular tiene un componente antiguo y el juego puede verse mal. Actualiza «Android System WebView» y «Chrome» en Play Store.");
  }

  /* pide a la pantalla todos los cuadros por segundo que tenga, sin cambiar la resolución */
  private void rapida() {
    Display d = getWindowManager().getDefaultDisplay();
    Display.Mode m = d.getMode();
    for (Display.Mode x : d.getSupportedModes())
      if (x.getPhysicalWidth() == m.getPhysicalWidth() && x.getPhysicalHeight() == m.getPhysicalHeight() && x.getRefreshRate() > m.getRefreshRate()) m = x;
    WindowManager.LayoutParams p = getWindow().getAttributes();
    p.preferredDisplayModeId = m.getModeId();
    getWindow().setAttributes(p);
  }

  /* lo que el juego puede pedirle a la app */
  private class Puente {
    @JavascriptInterface public String version() {
      File d = bajado;
      return d == null ? Paquete.dela(Juego.this) : d.getName();
    }

    /* número de la app misma: dice si el juego nuevo puede abrirse sin instalar una app nueva */
    @JavascriptInterface public int nucleo() {
      try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (PackageManager.NameNotFoundException e) { return 0; }
    }

    /* actualizar sin instalar: baja solo los archivos del juego y lo vuelve a abrir */
    @JavascriptInterface public void bajaJuego(String zip, String peso, String huella, String firma) {
      if (!zip.matches("[\\w.-]+\\.zip") || !peso.matches("\\d{1,9}") || !huella.matches("[0-9a-f]{64}")) return;
      Context c = getApplicationContext();
      Bajada.empieza(new File(getCacheDir(), "juego.zip"), BAJADAS + zip, Long.parseLong(peso), huella, f -> { try { Paquete.pon(c, f, firma); } finally { f.delete(); } });
    }

    @JavascriptInterface public void recarga() { runOnUiThread(() -> { if (web != null) { bajado = Paquete.elige(Juego.this); web.clearCache(true); web.loadUrl(CASA + "index.html"); } }); }

    @JavascriptInterface public void listo() { Paquete.listo(Juego.this); }

    @JavascriptInterface public String mala() { return Paquete.mala(Juego.this); }

    /* actualizar: baja la app nueva, dice cómo va y abre el instalador de Android */
    @JavascriptInterface public void baja(String apk, String peso, String huella) {
      if (!apk.matches("[\\w.-]+\\.apk") || !peso.matches("\\d{1,9}") || !huella.matches("[0-9a-f]{64}")) return;
      Bajada.empieza(Bajada.archivo(Juego.this), BAJADAS + apk, Long.parseLong(peso), huella, null);
    }

    @JavascriptInterface public String bajada() { return Bajada.estado(); }

    @JavascriptInterface public void instala() { runOnUiThread(Juego.this::instala); }

    /* jugar en la misma Wi-Fi: el juego pide, manda y pregunta en cada cuadro si llegó algo */
    @JavascriptInterface public void red(String p) {
      try {
        JSONObject o = new JSONObject(p);
        switch (o.getString("o")) {
          case "busca": antena(true); red.busca(); break;
          case "para": red.para(); break;
          case "abre": antena(true); red.abre(o.getString("i")); break;
          case "info": red.info(o.getString("i")); break;
          case "cierra": red.cierra(); break;
          case "une": antena(true); red.une(o.getString("ip"), o.getInt("p")); break;
          case "sale": red.sale(); break;
          case "echa": red.echa(o.getInt("c")); break;
          case "fin": red.fin(); antena(false); break;
          default: break;
        }
      } catch (JSONException | RuntimeException e) { /* pedido mal escrito: se ignora */ }
    }

    @JavascriptInterface public void redDi(int c, String m) { red.di(c, m); }

    @JavascriptInterface public String redLee() { return red.lee(); }

    @JavascriptInterface public String aparato() { return Build.MODEL; }
  }

  /* mientras se juega en la misma Wi-Fi, la antena no se duerme y deja pasar los avisos de las salas */
  @SuppressWarnings("deprecation")
  private synchronized void antena(boolean si) {
    try {
      if (avisos == null) {
        WifiManager w = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
        avisos = w.createMulticastLock("mocha");
        avisos.setReferenceCounted(false);
        veloz = w.createWifiLock(Build.VERSION.SDK_INT >= 29 ? WifiManager.WIFI_MODE_FULL_LOW_LATENCY : WifiManager.WIFI_MODE_FULL_HIGH_PERF, "mocha");
        veloz.setReferenceCounted(false);
      }
      if (si) { avisos.acquire(); veloz.acquire(); } else { avisos.release(); veloz.release(); }
    } catch (RuntimeException e) { /* el juego sigue igual, solo con la red menos ágil */ }
  }

  /* versión del navegador interno de Android, que es el que dibuja el juego */
  private int motor() {
    PackageInfo p = WebView.getCurrentWebViewPackage();
    try { return p == null ? 0 : Integer.parseInt(p.versionName.split("\\.")[0]); } catch (RuntimeException e) { return 99; }
  }

  private void avisa(String s) {
    new AlertDialog.Builder(this).setTitle("Mocha Dinos").setMessage(s).setPositiveButton("Entendido", null).show();
  }

  /* la primera vez, Android pide permitir que el juego instale su propia versión nueva; al volver, sigue solo */
  private void instala() {
    if (!Bajada.archivo(this).exists()) return;
    try {
      if (!getPackageManager().canRequestPackageInstalls()) {
        permiso = true;
        Toast.makeText(this, "Activa «Permitir de esta fuente» y vuelve atrás", Toast.LENGTH_LONG).show();
        startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
        return;
      }
      startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(Bajada.direccion(this), "application/vnd.android.package-archive")
        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK));
    } catch (ActivityNotFoundException | SecurityException e) { avisa("Tu celular no dejó abrir el instalador."); }
  }

  private void sigueInstalando() {
    if (!permiso) return;
    permiso = false;
    if (getPackageManager().canRequestPackageInstalls()) instala();
  }

  private void abre() {
    bajado = Paquete.elige(this);
    web = new WebView(this);
    web.setBackgroundColor(Color.rgb(27, 16, 48));
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setSupportZoom(false);
    s.setTextZoom(100);
    s.setUserAgentString(s.getUserAgentString() + " MochaApp");
    web.addJavascriptInterface(new Puente(), "MochaAndroid");
    web.setWebViewClient(new Cliente());
    setContentView(web);
    vigila();
    web.requestFocus();
    web.loadUrl(CASA + "index.html");
    completa();
  }

  private class Cliente extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      String u = r.getUrl().toString();
      if (u.equals(BAJADAS + "version.json")) return null;
      if (u.startsWith(CASA)) {
        String ruta = r.getUrl().getPath().substring(1);
        try {
          File d = bajado;
          return new WebResourceResponse(tipo(ruta), "utf-8", 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), d == null ? getAssets().open("juego/" + ruta) : Paquete.archivo(d, ruta));
        } catch (IOException e) { /* no existe: responde vacío */ }
      }
      return new WebResourceResponse("text/plain", "utf-8", 404, "No existe", null, new ByteArrayInputStream(new byte[0]));
    }

    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      return !r.getUrl().toString().startsWith(CASA);
    }

    /* si Android cierra el motor por falta de memoria, el juego se abre de nuevo desde lo último guardado, hasta tres veces */
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
      setContentView(new View(Juego.this));
      v.destroy();
      web = null;
      if (++caidas > 3) avisa("El juego se cerró varias veces. Actualiza «Android System WebView» en Play Store y vuelve a abrirlo.");
      else abre();
      return true;
    }
  }

  private static String tipo(String r) {
    if (r.endsWith(".html")) return "text/html";
    if (r.endsWith(".js")) return "text/javascript";
    if (r.endsWith(".css")) return "text/css";
    if (r.endsWith(".json")) return "application/json";
    return "application/octet-stream";
  }

  /* si las barras del sistema aparecen (un aviso, una captura, un dedo en la orilla), se esconden solas al rato */
  private void vigila() {
    if (Build.VERSION.SDK_INT >= 30) {
      web.setOnApplyWindowInsetsListener((v, i) -> {
        if (i.isVisible(WindowInsets.Type.navigationBars()) || i.isVisible(WindowInsets.Type.statusBars())) esconde();
        return WindowInsets.CONSUMED;
      });
    } else {
      getWindow().getDecorView().setOnSystemUiVisibilityChangeListener(f -> { if ((f & View.SYSTEM_UI_FLAG_HIDE_NAVIGATION) == 0) esconde(); });
    }
  }

  private final Runnable tapa = () -> { if (hasWindowFocus()) completa(); };

  private void esconde() {
    View d = getWindow().getDecorView();
    d.removeCallbacks(tapa);
    d.postDelayed(tapa, 1200);
  }

  private void completa() {
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
      if (c != null) {
        c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsets.Type.systemBars());
      }
    } else {
      getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
  }

  @Override public void onWindowFocusChanged(boolean f) {
    super.onWindowFocusChanged(f);
    if (f) completa();
  }

  /* Atrás pausa el juego; dos veces seguidas, sale */
  @Override public void onBackPressed() {
    long t = SystemClock.elapsedRealtime();
    if (t - atras < 2000) { moveTaskToBack(true); return; }
    atras = t;
    if (web != null) web.evaluateJavascript("if(Game.mode=='play')Game.paused=true", null);
    Toast.makeText(this, "Atrás otra vez para salir", Toast.LENGTH_SHORT).show();
    esconde();
  }

  @Override protected void onPause() { if (web != null) web.onPause(); super.onPause(); }
  @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); completa(); sigueInstalando(); }
  @Override protected void onDestroy() { red.fin(); antena(false); if (web != null) web.destroy(); super.onDestroy(); }
}
