// Back to top button. Appears after scrolling down; colour and corners come from the script tag.
(function () {
  var me = document.currentScript;
  var bg = (me && me.getAttribute('data-bg')) || '#1f2430';
  var radius = (me && me.getAttribute('data-radius')) || '8px';
  function start() {
    if (document.querySelector('.sc-totop, .totop, .to-top, .scroll-top-btn, #scroll-top-btn')) return;
    var css = document.createElement('style');
    css.textContent = '.sc-totop{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:90;width:42px;height:42px;padding:0;margin:0;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.35);border-radius:' + radius + ';background:' + bg + ';color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .2s,transform .2s,visibility .2s}.sc-totop.show{opacity:1;visibility:visible;transform:none}.sc-totop:hover{filter:brightness(1.15)}.sc-totop:focus-visible{outline:2px solid ' + bg + ';outline-offset:3px}@media (prefers-reduced-motion:reduce){.sc-totop{transition:none}}@media print{.sc-totop{display:none}}';
    document.head.appendChild(css);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sc-totop';
    b.setAttribute('aria-label', 'Back to top');
    b.title = 'Back to top';
    b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(b);
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      b.classList.toggle('show', y > 500);
    }
    document.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true, capture: true });
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
