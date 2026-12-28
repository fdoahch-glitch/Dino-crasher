import java.io.FileInputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.KeyStore;
import java.security.PrivateKey;
import java.security.Signature;
import java.util.Base64;

/** Firma el juego que se baja solo, con la misma llave de la app. Uso: java android/Firma.java archivo.zip  (con LLAVE y CLAVE, como compila.sh) */
class Firma {
  public static void main(String[] a) throws Exception {
    char[] c = Files.readString(Path.of(System.getenv("CLAVE"))).trim().toCharArray();
    KeyStore k = KeyStore.getInstance(KeyStore.getDefaultType());
    try (FileInputStream f = new FileInputStream(System.getenv("LLAVE"))) { k.load(f, c); }
    Signature s = Signature.getInstance("SHA256withRSA");
    s.initSign((PrivateKey) k.getKey(k.aliases().nextElement(), c));
    s.update(Files.readAllBytes(Path.of(a[0])));
    System.out.println(Base64.getEncoder().encodeToString(s.sign()));
  }
}
