package cl.mochadinos.juego;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.Charset;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Red local de la app: encuentra salas en la misma Wi-Fi (UDP) y lleva los mensajes entre los equipos (TCP).
 * No usa internet ni servidores. Habla igual que pc/red.js: una línea de texto por mensaje.
 * Avisos hacia el juego, uno por línea: tipo, número de conexión y texto, separados por tabulador.
 * s: sala vista, e: entró alguien, x: se fue alguien, c: conectado, f: sin conexión, m: mensaje, n: no se pudo abrir la sala
 */
public class Red {
  private static final int PUERTO = 47610, MAXENT = 65536, MAXSAL = 8000000, CUPO = 10;
  private static final String MARCA = "MOCHA1";
  private static final Charset U8 = Charset.forName("UTF-8");
  private final StringBuilder avisos = new StringBuilder();
  private final Map<Integer, Tubo> con = new ConcurrentHashMap<>();
  private final AtomicInteger num = new AtomicInteger();
  private volatile String info = "";
  private volatile ServerSocket srv;
  private volatile DatagramSocket oidor, buscador;
  private volatile Tubo yo;

  /* ---------- lo que pide el juego ---------- */
  public synchronized void busca() {
    if (buscador != null) return;
    try {
      DatagramSocket s = buscador = udp(PUERTO + 9);
      hilo(() -> {
        while (!s.isClosed()) {
          DatagramPacket p = recibe(s);
          if (p == null) continue;
          String t = texto(p);
          int i = t.indexOf('\t');
          if (t.startsWith(MARCA + "!") && i > 0) avisa('s', 0, p.getAddress().getHostAddress() + " " + t.substring(MARCA.length() + 1, i) + " " + t.substring(i + 1));
        }
      });
      /* pregunta a toda la red y, por si el aparato no deja pasar avisos generales, equipo por equipo */
      hilo(() -> {
        for (int k = 0; !s.isClosed(); k++) {
          for (InetAddress d : difusion()) manda(s, MARCA + "?", d, PUERTO);
          if (k % 4 == 1) for (InterfaceAddress a : redes()) {
            byte[] b = a.getAddress().getAddress();
            for (int j = 1; j < 255 && !s.isClosed(); j++) {
              b[3] = (byte) j;
              try { manda(s, MARCA + "?", InetAddress.getByAddress(b), PUERTO); } catch (IOException e) { break; }
            }
          }
          duerme(1000);
        }
      });
    } catch (IOException e) { buscador = null; }
  }

  public synchronized void para() {
    if (buscador != null) buscador.close();
    buscador = null;
  }

  public synchronized void abre(String i) {
    cierra();
    info = i;
    ServerSocket s = null;
    for (int k = 0; k < 4 && s == null; k++) {
      try {
        s = new ServerSocket();
        s.setReuseAddress(true);
        s.bind(new InetSocketAddress(k < 3 ? PUERTO + k : 0));
      } catch (IOException e) { s = null; }
    }
    if (s == null) { avisa('n', 0, ""); return; }
    final ServerSocket sv = srv = s;
    hilo(() -> {
      while (!sv.isClosed()) {
        try {
          Socket c = sv.accept();
          if (con.size() >= CUPO) { c.close(); continue; }
          int n = num.incrementAndGet();
          Tubo t = new Tubo(c, n, MAXENT);
          con.put(n, t);
          avisa('e', n, "");
          t.parte();
        } catch (IOException e) { if (!sv.isClosed()) duerme(200); }
      }
    });
    try {
      DatagramSocket o = oidor = udp(PUERTO);
      hilo(() -> {
        while (!o.isClosed()) {
          DatagramPacket p = recibe(o);
          if (p != null && texto(p).equals(MARCA + "?")) manda(o, ficha(sv), p.getAddress(), p.getPort());
        }
      });
      hilo(() -> {
        while (!o.isClosed()) {
          for (InetAddress d : difusion()) manda(o, ficha(sv), d, PUERTO + 9);
          duerme(1000);
        }
      });
    } catch (IOException e) { avisa('n', 0, ""); }
  }

  public void info(String i) { info = i; }

  public synchronized void cierra() {
    if (oidor != null) oidor.close();
    oidor = null;
    try { if (srv != null) srv.close(); } catch (IOException e) { /* ya estaba cerrada */ }
    srv = null;
    for (Integer n : new ArrayList<>(con.keySet())) { Tubo t = con.remove(n); if (t != null) t.termina(); }
  }

  public synchronized void une(String ip, int puerto) {
    sale();
    Tubo t = yo = new Tubo(new Socket(), 0, MAXSAL);
    hilo(() -> {
      try {
        t.s.connect(new InetSocketAddress(ip, puerto), 4000);
        if (t == yo) { avisa('c', 0, ""); t.parte(); } else t.corta();
      } catch (IOException e) { t.corta(); if (t == yo) { yo = null; avisa('f', 0, ""); } }
    });
  }

  public synchronized void sale() {
    Tubo t = yo;
    yo = null;
    if (t != null) t.termina();
  }

  public void echa(int c) { Tubo t = con.get(c); if (t != null) t.termina(); }

  /* c: -1 al anfitrión, 0 a todos, o el número de una conexión */
  public void di(int c, String m) {
    byte[] b = (m + "\n").getBytes(U8);
    if (c < 0) { Tubo t = yo; if (t != null) t.pon(b); }
    else if (c > 0) { Tubo t = con.get(c); if (t != null) t.pon(b); }
    else for (Tubo t : con.values()) t.pon(b);
  }

  public String lee() {
    synchronized (avisos) {
      if (avisos.length() == 0) return "";
      String s = avisos.toString();
      avisos.setLength(0);
      return s;
    }
  }

  public void fin() { para(); cierra(); sale(); }

  /* ---------- por dentro ---------- */
  private void avisa(char t, int c, String s) {
    synchronized (avisos) {
      if (avisos.length() > 4 * MAXSAL) avisos.setLength(0);
      avisos.append(t).append('\t').append(c).append('\t').append(s).append('\n');
    }
  }

  /* una conexión: un hilo lee y otro escribe, para que el juego nunca espere a la red */
  private class Tubo {
    final Socket s; final int n, max;
    final LinkedBlockingQueue<byte[]> cola = new LinkedBlockingQueue<>();
    final AtomicInteger peso = new AtomicInteger();

    Tubo(Socket s, int n, int max) { this.s = s; this.n = n; this.max = max; }

    void parte() throws IOException {
      s.setTcpNoDelay(true);
      s.setKeepAlive(true);
      hilo(this::lee);
      hilo(this::escribe);
    }

    void pon(byte[] b) {
      if (peso.addAndGet(b.length) > MAXSAL) { corta(); return; }
      cola.add(b);
    }

    void termina() { cola.add(new byte[0]); }

    void corta() {
      try { s.close(); } catch (IOException e) { /* ya estaba cerrada */ }
      cola.add(new byte[0]);
    }

    private void escribe() {
      try {
        OutputStream o = s.getOutputStream();
        while (true) {
          byte[] b = cola.take();
          if (b.length == 0) break;
          o.write(b);
          peso.addAndGet(-b.length);
        }
      } catch (IOException | InterruptedException e) { /* se cortó */ }
      try { s.close(); } catch (IOException e) { /* ya estaba cerrada */ }
    }

    private void lee() {
      try {
        InputStream i = new BufferedInputStream(s.getInputStream(), 32768);
        ByteArrayOutputStream l = new ByteArrayOutputStream(8192);
        int c;
        while ((c = i.read()) >= 0) {
          if (c == '\n') {
            if (n > 0 || this == yo) avisa('m', n, new String(l.toByteArray(), U8));
            l.reset();
          } else {
            l.write(c);
            if (l.size() > max) break;
          }
        }
      } catch (IOException e) { /* se cortó */ }
      corta();
      if (n > 0) { if (con.remove(n) != null) avisa('x', n, ""); }
      else if (this == yo) { yo = null; avisa('f', 0, ""); }
    }
  }

  private String ficha(ServerSocket s) { return MARCA + "!" + s.getLocalPort() + "\t" + info; }

  private static DatagramSocket udp(int puerto) throws IOException {
    DatagramSocket s = new DatagramSocket(null);
    s.setReuseAddress(true);
    s.setBroadcast(true);
    s.bind(new InetSocketAddress(puerto));
    return s;
  }

  private static DatagramPacket recibe(DatagramSocket s) {
    DatagramPacket p = new DatagramPacket(new byte[4096], 4096);
    try { s.receive(p); return p; } catch (IOException e) { if (!s.isClosed()) duerme(200); return null; }
  }

  private static void manda(DatagramSocket s, String t, InetAddress d, int puerto) {
    byte[] b = t.getBytes(U8);
    try { s.send(new DatagramPacket(b, b.length, d, puerto)); } catch (IOException | RuntimeException e) { /* esa red no lo permite */ }
  }

  private static String texto(DatagramPacket p) { return new String(p.getData(), 0, p.getLength(), U8); }

  private static List<InterfaceAddress> redes() {
    List<InterfaceAddress> l = new ArrayList<>();
    try {
      for (NetworkInterface i : Collections.list(NetworkInterface.getNetworkInterfaces()))
        if (i.isUp() && !i.isLoopback() && !i.isPointToPoint())
          for (InterfaceAddress a : i.getInterfaceAddresses()) if (a.getAddress() instanceof Inet4Address) l.add(a);
    } catch (IOException | RuntimeException e) { /* sin red */ }
    return l;
  }

  private static List<InetAddress> difusion() {
    List<InetAddress> l = new ArrayList<>();
    try { l.add(InetAddress.getByName("255.255.255.255")); } catch (IOException e) { /* no ocurre */ }
    for (InterfaceAddress a : redes()) if (a.getBroadcast() != null) l.add(a.getBroadcast());
    return l;
  }

  private static void hilo(Runnable r) { Thread t = new Thread(r, "red"); t.setDaemon(true); t.start(); }

  private static void duerme(int ms) { try { Thread.sleep(ms); } catch (InterruptedException e) { /* sigue */ } }
}
