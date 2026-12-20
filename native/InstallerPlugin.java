package id.sempoa.latihan;

import android.content.Intent;
import android.net.Uri;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Mengunduh APK pembaruan dari repo ini lalu membuka pemasang Android. */
@CapacitorPlugin(name = "Installer")
public class InstallerPlugin extends Plugin {
  // Hanya tautan rilis repo ini yang boleh diunduh, agar jembatan JS tidak bisa disalahgunakan.
  private static final String ALLOWED = "https://github.com/omjhony/sempoa.apk/releases/download/";

  @PluginMethod
  public void install(PluginCall call) {
    String url = call.getString("url");
    if (url == null || !url.startsWith(ALLOWED)) { call.reject("URL tidak diizinkan"); return; }
    if (!getContext().getPackageManager().canRequestPackageInstalls()) {
      Intent s = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
          Uri.parse("package:" + getContext().getPackageName()));
      s.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
      getContext().startActivity(s);
      call.reject("izin");
      return;
    }
    new Thread(() -> {
      try {
        File dir = new File(getContext().getCacheDir(), "update");
        dir.mkdirs();
        File apk = new File(dir, "sempoa.apk");
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
        try (InputStream in = c.getInputStream(); FileOutputStream out = new FileOutputStream(apk)) {
          byte[] buf = new byte[65536];
          int n;
          while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        }
        if (apk.length() < 1000000) throw new Exception("file tidak lengkap");
        Uri u = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", apk);
        Intent i = new Intent(Intent.ACTION_VIEW);
        i.setDataAndType(u, "application/vnd.android.package-archive");
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(i);
        call.resolve();
      } catch (Exception e) {
        call.reject("Gagal: " + e.getMessage());
      }
    }).start();
  }
}
