package cl.mochadinos.juego;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;
import android.util.Base64;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.security.Signature;
import java.security.cert.CertificateFactory;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * El juego bajado de internet, que reemplaza al que viene dentro de la app sin instalar nada.
 * Solo se acepta si está firmado con la misma llave de la app, y si no logra abrir dos veces se vuelve al anterior.
 */
final class Paquete {
  private static final long TOPE = 40L << 20;

  private Paquete() { }

  private static SharedPreferences notas(Context c) { return c.getSharedPreferences("paquete", Context.MODE_PRIVATE); }

  private static File carpeta(Context c) { return new File(c.getFilesDir(), "juego"); }

  static String dela(Context c) {
    try { return c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionName; } catch (PackageManager.NameNotFoundException e) { return ""; }
  }

  /* la carpeta con el juego que hay que abrir, o null si corresponde el de la app */
  static synchronized File elige(Context c) {
    SharedPreferences n = notas(c);
    String v = n.getString("v", "");
    File d = v.isEmpty() ? null : new File(carpeta(c), v);
    if (d != null && !n.getBoolean("ok", false)) {
      int k = n.getInt("intentos", 0) + 1;
      n.edit().putInt("intentos", k).commit();
      if (k > 2) { n.edit().putString("mala", v).commit(); d = null; }
    }
    if (d != null && (!mayor(v, dela(c)) || !new File(d, "index.html").exists())) d = null;
    if (d == null && !v.isEmpty()) n.edit().remove("v").remove("ok").remove("intentos").commit();
    File[] l = carpeta(c).listFiles();
    if (l != null) for (File x : l) if (!x.equals(d)) borra(x);
    return d;
  }

  /* el juego avisa que abrió bien */
  static void listo(Context c) { if (!notas(c).getString("v", "").isEmpty()) notas(c).edit().putBoolean("ok", true).apply(); }

  /* una versión que no logró abrir: no se vuelve a bajar sola */
  static String mala(Context c) { return notas(c).getString("mala", ""); }

  /* comprueba la firma y deja el juego nuevo listo para la próxima vez que se abra */
  static synchronized void pon(Context c, File zip, String firma) throws Exception {
    byte[] b = Files.readAllBytes(zip.toPath());
    Signature s = Signature.getInstance("SHA256withRSA");
    s.initVerify(CertificateFactory.getInstance("X.509").generateCertificate(new ByteArrayInputStream(llave(c))));
    s.update(b);
    if (!s.verify(Base64.decode(firma, Base64.DEFAULT))) throw new IOException("firma equivocada");
    File t = new File(carpeta(c), "nuevo");
    borra(t);
    String raiz = t.getCanonicalPath() + File.separator;
    long n = 0;
    try (ZipInputStream z = new ZipInputStream(new FileInputStream(zip))) {
      byte[] m = new byte[16384];
      for (ZipEntry e; (e = z.getNextEntry()) != null; ) {
        File f = new File(t, e.getName());
        if (!f.getCanonicalPath().startsWith(raiz)) throw new IOException("ruta equivocada");
        if (e.isDirectory()) continue;
        f.getParentFile().mkdirs();
        try (OutputStream o = new FileOutputStream(f)) {
          for (int k; (k = z.read(m)) > 0; ) { if ((n += k) > TOPE) throw new IOException("demasiado grande"); o.write(m, 0, k); }
        }
      }
    }
    /* la versión va dentro de lo firmado, así nadie puede hacer pasar una antigua por nueva */
    String v = new String(Files.readAllBytes(new File(t, "version.txt").toPath()), "UTF-8").trim();
    String actual = notas(c).getString("v", "");
    if (!v.matches("\\d+(\\.\\d+){1,2}") || !mayor(v, dela(c)) || !new File(t, "index.html").exists()) throw new IOException("versión equivocada");
    if (!actual.isEmpty() && !mayor(v, actual)) throw new IOException("ya está");
    File d = new File(carpeta(c), v);
    borra(d);
    if (!t.renameTo(d)) throw new IOException("no se pudo guardar");
    notas(c).edit().putString("v", v).putBoolean("ok", false).putInt("intentos", 0).commit();
  }

  @SuppressWarnings("deprecation")
  private static byte[] llave(Context c) throws PackageManager.NameNotFoundException {
    PackageManager p = c.getPackageManager();
    if (Build.VERSION.SDK_INT >= 28) {
      PackageInfo i = p.getPackageInfo(c.getPackageName(), PackageManager.GET_SIGNING_CERTIFICATES);
      return i.signingInfo.getApkContentsSigners()[0].toByteArray();
    }
    return p.getPackageInfo(c.getPackageName(), PackageManager.GET_SIGNATURES).signatures[0].toByteArray();
  }

  static boolean mayor(String a, String b) {
    String[] x = a.split("\\."), y = b.split("\\.");
    for (int i = 0; i < 3; i++) {
      int p = i < x.length && x[i].matches("\\d{1,8}") ? Integer.parseInt(x[i]) : 0, q = i < y.length && y[i].matches("\\d{1,8}") ? Integer.parseInt(y[i]) : 0;
      if (p != q) return p > q;
    }
    return false;
  }

  /* un archivo del juego bajado; nunca sale de su carpeta */
  static InputStream archivo(File d, String ruta) throws IOException {
    File f = new File(d, ruta);
    if (!f.getCanonicalPath().startsWith(d.getCanonicalPath() + File.separator)) throw new IOException("ruta equivocada");
    return new FileInputStream(f);
  }

  private static void borra(File f) {
    File[] l = f.listFiles();
    if (l != null) for (File x : l) borra(x);
    f.delete();
  }
}
