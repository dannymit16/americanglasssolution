// Sends a copy of every Web3Forms lead form on the page to the ags-lead endpoint,
// which forwards it to Danny's WhatsApp. It never blocks or changes the normal form submit.
(function () {
  if (!/americanglasssolution\.com$/.test(location.hostname)) return;
  var URL_ = 'https://fuvneveypgdggoaxhekn.supabase.co/functions/v1/ags-lead';
  var q = new URLSearchParams(location.search);
  var gclid = q.get('gclid') || '';
  try { if (gclid) sessionStorage.setItem('ags_gclid', gclid); gclid = gclid || sessionStorage.getItem('ags_gclid') || ''; } catch (_) {}
  function v(f, n) { var el = f.querySelector('[name="' + n + '"]'); return el ? String(el.value || '').trim() : ''; }
  function hook(f) {
    if (f.__agsHooked) return; f.__agsHooked = true;
    f.addEventListener('submit', function () {
      try {
        var phone = v(f, 'phone');
        if (phone.replace(/\D/g, '').length < 10) return;
        var hp = f.querySelector('[name="botcheck"]');
        var data = {
          name: v(f, 'name'), phone: phone, address: v(f, 'address'), city: v(f, 'city'), zip: v(f, 'zip'),
          service: v(f, 'service'), when: v(f, 'arrival_window'), message: v(f, 'message'),
          cat: v(f, 'lp_category'), kw: v(f, 'keyword') || q.get('kwd') || q.get('kw') || '',
          gclid: (v(f, 'gclid') || gclid) ? 'yes' : '',
          page: location.pathname.replace(/^\/(pages\/)?/, '').replace(/\.html$/, '') || 'home',
          hp: hp && (hp.type === 'checkbox' ? hp.checked : hp.value) ? '1' : ''
        };
        var body = JSON.stringify(data);
        if (navigator.sendBeacon && navigator.sendBeacon(URL_, new Blob([body], { type: 'text/plain' }))) return;
        fetch(URL_, { method: 'POST', body: body, keepalive: true, headers: { 'content-type': 'text/plain' } });
      } catch (_) {}
    }, true);
  }
  function run() { document.querySelectorAll('form[action*="web3forms"]').forEach(hook); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
