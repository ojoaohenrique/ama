/* =========================================================
   layout.js · comportamento comum a todas as páginas
   (menu, cabeçalho, animações, WhatsApp, dados de contato)
   ========================================================= */
(function () {
  'use strict';
  var U = window.AMA.utils;

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    var toggle = U.qs('.nav-toggle');
    var nav = U.qs('#menu-principal');
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
      if (open) { var first = nav.querySelector('a'); if (first) first.focus(); }
    }
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 1061px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
  }

  /* ---------- Cabeçalho ao rolar ---------- */
  function initHeader() {
    var header = U.qs('.site-header');
    if (!header) return;
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Animações de entrada ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;

  function reveal(root) {
    U.qsa('.reveal:not(.is-visible)', root).forEach(function (el) {
      if (io) io.observe(el); else el.classList.add('is-visible');
    });
  }

  /* ---------- Faixa "proposta" ---------- */
  function initNotice() {
    var bar = U.qs('.notice-bar');
    if (!bar) return;
    var fechada = false;
    try { fechada = sessionStorage.getItem('ama:aviso-fechado') === '1'; } catch (e) { /* ignora */ }
    bar.hidden = !U.config().modoProposta || fechada;
    var btn = U.qs('.notice-bar__close', bar);
    if (btn) btn.addEventListener('click', function () {
      bar.hidden = true;
      try { sessionStorage.setItem('ama:aviso-fechado', '1'); } catch (e) { /* ignora */ }
    });
  }

  /* ---------- Dados de contato e WhatsApp ---------- */
  var ROTULOS = {
    email: 'E-mail a definir',
    telefone: 'Telefone a definir',
    endereco: 'Endereço a ser informado pela diretoria',
    horario: 'Horário de atendimento a definir',
    instagram: 'Instagram a definir',
    facebook: 'Facebook a definir',
    pix: 'Chave Pix a definir',
    cnpj: '63.320.522/0001-90',
    cidade: ''
  };

  function preencherContato() {
    var c = U.config();
    U.qsa('[data-config]').forEach(function (el) {
      var campo = el.getAttribute('data-config');
      var valor = (c[campo] || '').trim();
      el.classList.toggle('pending', !valor);
      if (!valor) { el.textContent = ROTULOS[campo] || 'A definir'; return; }
      if (el.tagName === 'A') {
        if (campo === 'email') el.href = 'mailto:' + valor;
        else if (campo === 'telefone') el.href = 'tel:' + valor.replace(/[^\d+]/g, '');
        else el.href = valor.indexOf('http') === 0 ? valor : 'https://' + valor;
      }
      el.textContent = campo === 'instagram' ? '@' + valor.replace(/\/+$/, '').split('/').pop() : valor;
    });

    var w = U.whatsappNumero();
    U.qsa('[data-whatsapp]').forEach(function (a) {
      a.href = U.whatsappLink(a.getAttribute('data-whatsapp') || 'Olá! Vim pelo site da AMA.');
      a.target = '_blank';
      a.rel = 'noopener';
      if (w.provisorio) a.setAttribute('title', 'Número divulgado pela AMA, a confirmar como WhatsApp oficial');
      else a.removeAttribute('title');
    });
    U.qsa('[data-whatsapp-status]').forEach(function (el) {
      el.textContent = w.provisorio ? 'número a confirmar' : 'fale conosco';
    });
  }

  /* ---------- Toast ---------- */
  function toast(msg) {
    var region = U.qs('.toast-region');
    if (!region) {
      region = document.createElement('div');
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    region.appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }

  /* Copiar chave Pix */
  function initPix() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy-pix]');
      if (!b) return;
      var chave = (U.config().pix || '').trim();
      if (!chave) return;
      var ok = function () { toast('Chave Pix copiada: ' + chave); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(chave).then(ok, function () { fallback(chave); ok(); });
      } else { fallback(chave); ok(); }
    });
    function fallback(t) {
      var ta = document.createElement('textarea');
      ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (err) { /* ignora */ }
      ta.remove();
    }
  }

  /* PWA: registra o service worker e oferece instalar o app */
  function initPWA() {
    var base = document.documentElement.getAttribute('data-base') || '';
    var seguro = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if ('serviceWorker' in navigator && seguro) {
      navigator.serviceWorker.register(base + 'sw.js').catch(function (e) { console.warn('[AMA] Service worker não registrado', e); });
    }
    var pedido = null;
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      pedido = e;
      U.qsa('[data-instalar]').forEach(function (b) { b.hidden = false; });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-instalar]') || !pedido) return;
      pedido.prompt();
      pedido.userChoice.finally(function () {
        pedido = null;
        U.qsa('[data-instalar]').forEach(function (b) { b.hidden = true; });
      });
    });
    window.addEventListener('appinstalled', function () { toast('Aplicativo da AMA instalado!'); });
  }

  function init() {
    initPWA();
    initPix();
    initMenu();
    initHeader();
    initNotice();
    preencherContato();
    U.qsa('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    reveal(document);
    window.AMA.store.subscribe(preencherContato);
  }

  window.AMA.layout = { reveal: reveal, toast: toast, refreshContact: preencherContato };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
