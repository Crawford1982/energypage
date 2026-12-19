(function () {
  var id = 'G-QB04Y92932';
  var key = 'spillway-analytics-consent-v1';
  var privacy = 'privacy.html';
  var loaded = false;
  function choice() { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } }
  function save(accept) { try { localStorage.setItem(key, JSON.stringify({ accept: accept, at: Date.now() })); } catch (e) {} }
  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'denied' });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
  }
  function banner() {
    var box = document.createElement('section');
    box.setAttribute('aria-label', 'Analytics cookies');
    box.style.cssText = 'position:fixed;z-index:1000;left:16px;right:16px;bottom:16px;max-width:560px;margin:auto;padding:18px;border:1px solid var(--rule,#d9d3c6);border-radius:6px;background:var(--surface,#efebe2);color:var(--text,#1a1a18);font:15px/1.5 system-ui,sans-serif;box-shadow:0 4px 24px rgba(0,0,0,.2)';
    box.innerHTML = '<p style="margin:0 0 12px">May I use optional Google Analytics cookies to see which pages are useful? Nothing loads unless you choose Allow. <a href="' + privacy + '" style="color:inherit">Privacy</a></p><button type="button" data-c="no" style="min-height:44px;margin-right:8px;padding:8px 16px;font:600 14px system-ui,sans-serif;cursor:pointer;color:inherit;background:transparent;border:1px solid currentColor;border-radius:4px">No thanks</button><button type="button" data-c="yes" style="min-height:44px;padding:8px 16px;font:600 14px system-ui,sans-serif;cursor:pointer;color:inherit;background:transparent;border:1px solid currentColor;border-radius:4px">Allow analytics</button>';
    box.querySelector('[data-c=no]').onclick = function () { save(false); box.remove(); };
    box.querySelector('[data-c=yes]').onclick = function () { save(true); box.remove(); load(); };
    document.body.appendChild(box);
  }
  function init() {
    var c = choice();
    if (c && c.accept === true) { load(); return; }
    if (c && c.accept === false) return;
    banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
