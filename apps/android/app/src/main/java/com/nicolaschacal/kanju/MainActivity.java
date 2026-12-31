package com.nicolaschacal.kanju;

import android.content.Intent;
import android.os.Bundle;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.PluginHandle;
import com.getcapacitor.WebViewListener;
import ee.forgr.capacitor.social.login.GoogleProvider;
import ee.forgr.capacitor.social.login.ModifiedMainActivityForSocialLoginPlugin;
import ee.forgr.capacitor.social.login.SocialLoginPlugin;
import java.util.Locale;

// Pantalla completa: el juego ocupa todo y las barras del sistema se esconden (aparecen al deslizar desde el borde).
// El tamaño de la muesca se le pasa al CSS como --sist-arr, --sist-aba, --sist-izq y --sist-der (ver herramientas/arma.mjs).
public class MainActivity extends BridgeActivity implements ModifiedMainActivityForSocialLoginPlugin {
    private String medidas = null;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        completa();
        WebView web = getBridge().getWebView();
        ViewCompat.setOnApplyWindowInsetsListener(web, (v, w) -> {
            Insets s = w.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            // Con el teclado abierto (escribir el nombre), la página se achica para que se vea lo que se escribe
            int teclado = w.getInsets(WindowInsetsCompat.Type.ime()).bottom;
            v.setPadding(0, 0, 0, 0);
            android.view.ViewGroup.MarginLayoutParams m = (android.view.ViewGroup.MarginLayoutParams) v.getLayoutParams();
            if (m.bottomMargin != teclado) { m.bottomMargin = teclado; v.setLayoutParams(m); }
            float d = getResources().getDisplayMetrics().density;
            medidas = String.format(Locale.US,
                "(function(){var r=document.documentElement.style;r.setProperty('--sist-arr','%.1fpx');r.setProperty('--sist-aba','%.1fpx');" +
                "r.setProperty('--sist-izq','%.1fpx');r.setProperty('--sist-der','%.1fpx');dispatchEvent(new Event('orientationchange'))})()",
                s.top / d, (teclado > 0 ? 0 : s.bottom) / d, s.left / d, s.right / d);
            pasa(web);
            return WindowInsetsCompat.CONSUMED;
        });
        getBridge().addWebViewListener(new WebViewListener() {
            @Override
            public void onPageLoaded(WebView w) { pasa(w); }
        });
        ViewCompat.requestApplyInsets(web);
    }

    @Override
    public void onResume() { super.onResume(); completa(); }

    @Override
    public void onWindowFocusChanged(boolean tiene) { super.onWindowFocusChanged(tiene); if (tiene) completa(); }

    // Google devuelve por aquí la respuesta al guardar el avance (igual que en HUMAIA)
    @Override
    public void onActivityResult(int pedido, int resultado, Intent datos) {
        super.onActivityResult(pedido, resultado, datos);
        if (pedido < GoogleProvider.REQUEST_AUTHORIZE_GOOGLE_MIN || pedido >= GoogleProvider.REQUEST_AUTHORIZE_GOOGLE_MAX) return;
        PluginHandle p = getBridge().getPlugin("SocialLogin");
        if (p != null && p.getInstance() instanceof SocialLoginPlugin) ((SocialLoginPlugin) p.getInstance()).handleGoogleLoginIntent(pedido, datos);
    }

    @Override
    public void IHaveModifiedTheMainActivityForTheUseWithSocialLoginPlugin() {}

    private void completa() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }

    private void pasa(WebView w) { if (medidas != null) w.post(() -> w.evaluateJavascript(medidas, null)); }
}
