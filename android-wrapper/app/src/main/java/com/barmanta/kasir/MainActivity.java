package com.barmanta.kasir;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.webkit.DownloadListener;
import android.media.AudioManager;
import android.content.Context;

public class MainActivity extends Activity {
  private static final String ADMIN_URL = "https://dwiatmajadm-afk.github.io/toko-kopi-barmanta/admin.html";

  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    WebView web = new WebView(this);
    web.setWebViewClient(new WebViewClient());
    web.setWebChromeClient(new WebChromeClient());
    WebSettings settings = web.getSettings();
    settings.setJavaScriptEnabled(true);
    settings.setDomStorageEnabled(true);
    settings.setBuiltInZoomControls(false);
    settings.setUseWideViewPort(true);
    settings.setLoadWithOverviewMode(true);
    settings.setTextZoom(100);
    settings.setAllowFileAccess(false);
    settings.setDatabaseEnabled(true);
    web.loadUrl(ADMIN_URL);
    web.setDownloadListener(new DownloadListener() {
      @Override public void onDownloadStart(String url, String userAgent, String contentDisposition, String mimetype, long contentLength) {
        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
      }
    });
    setVolumeControlStream(AudioManager.STREAM_MUSIC);
    setContentView(web);
  }
}
