package com.barmanta.kasir;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
  private static final String ADMIN_URL = "https://dwiatmajadm-afk.github.io/toko-kopi-barmanta/admin.html";

  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    WebView web = new WebView(this);
    web.setWebViewClient(new WebViewClient());
    WebSettings settings = web.getSettings();
    settings.setJavaScriptEnabled(true);
    settings.setDomStorageEnabled(true);
    settings.setBuiltInZoomControls(false);
    settings.setAllowFileAccess(false);
    settings.setDatabaseEnabled(true);
    web.loadUrl(ADMIN_URL);
    setContentView(web);
  }
}
