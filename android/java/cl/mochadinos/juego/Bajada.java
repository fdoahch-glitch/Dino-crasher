package cl.mochadinos.juego;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

/** Baja lo nuevo y comprueba su huella. Si es la app completa, se la muestra solo al instalador de Android. */
public class Bajada extends ContentProvider {
  private static volatile int avance = -1;
  private static volatile String estado = "quieta";

  static File archivo(Context c) { return new File(new File(c.getCacheDir(), "nueva"), "MochaDinos.apk"); }

  static Uri direccion(Context c) { return Uri.parse("content://" + c.getPackageName() + ".nueva/MochaDinos.apk"); }

  /* quieta, baja 42, lista o error */
  static String estado() { return estado.equals("baja") ? "baja " + avance : estado; }

  interface Paso { void con(File f) throws Exception; }

  static synchronized void empieza(File f, String url, long peso, String huella, Paso despues) {
    if (estado.equals("baja")) return;
    estado = "baja";
    avance = 0;
    new Thread(() -> {
      try {
        baja(url, f, peso, huella);
        if (despues != null) despues.con(f);
        estado = "lista";
      } catch (Exception e) {
        f.delete();
        estado = "error";
      }
    }, "bajada").start();
  }

  private static void baja(String url, File f, long peso, String huella) throws Exception {
    f.getParentFile().mkdirs();
    HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
    h.setConnectTimeout(15000);
    h.setReadTimeout(20000);
    h.setUseCaches(false);
    MessageDigest d = MessageDigest.getInstance("SHA-256");
    try {
      if (h.getResponseCode() != 200) throw new IOException("respuesta " + h.getResponseCode());
      try (InputStream in = h.getInputStream(); OutputStream out = new FileOutputStream(f)) {
        byte[] b = new byte[16384];
        long n = 0;
        for (int k; (k = in.read(b)) > 0; ) {
          n += k;
          if (n > peso) throw new IOException("más grande de lo anunciado");
          out.write(b, 0, k);
          d.update(b, 0, k);
          avance = (int) Math.min(99, n * 100 / peso);
        }
      }
    } finally {
      h.disconnect();
    }
    StringBuilder s = new StringBuilder();
    for (byte x : d.digest()) s.append(String.format("%02x", x));
    if (!s.toString().equals(huella)) throw new IOException("archivo dañado");
  }

  /* ---------- lo que lee el instalador ---------- */
  @Override public boolean onCreate() { return true; }

  @Override public String getType(Uri u) { return "application/vnd.android.package-archive"; }

  @Override public ParcelFileDescriptor openFile(Uri u, String modo) throws FileNotFoundException {
    if (!"r".equals(modo)) throw new FileNotFoundException("solo lectura");
    return ParcelFileDescriptor.open(archivo(getContext()), ParcelFileDescriptor.MODE_READ_ONLY);
  }

  @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
    MatrixCursor c = new MatrixCursor(new String[] {OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE});
    c.addRow(new Object[] {"MochaDinos.apk", archivo(getContext()).length()});
    return c;
  }

  @Override public Uri insert(Uri u, ContentValues v) { return null; }
  @Override public int delete(Uri u, String s, String[] a) { return 0; }
  @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
