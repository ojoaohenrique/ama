/* =========================================================
   components.js · componentes de interface reutilizáveis
   (cartões, eventos, galeria, modal de notícia, lightbox)
   ========================================================= */
(function () {
  'use strict';
  var U = window.AMA.utils;
  var I = U.icons;
  var esc = U.esc;

  /* Caminho relativo: o painel fica em /admin, o site na raiz */
  var BASE = document.documentElement.getAttribute('data-base') || '';
  function src(caminho) {
    if (!caminho) return '';
    if (/^(data:|https?:|blob:|\/)/.test(caminho)) return caminho;
    return BASE + caminho;
  }

  function tagExemplo(item) {
    return item && item.exemplo ? '<span class="tag tag--prov">Exemplo</span>' : '';
  }

  /* ---------- Cartão de notícia ---------- */
  function newsCard(n, opts) {
    opts = opts || {};
    var tipo = U.TIPOS[n.tipo] || 'Notícia';
    var tag = '<span class="tag tag--' + esc(n.tipo) + '">' + esc(tipo) + '</span>';
    var media = n.imagem
      ? '<div class="card__media"><img src="' + esc(src(n.imagem)) + '" alt="" loading="lazy" decoding="async" width="800" height="600">' + tag + '</div>'
      : '';
    return '' +
      '<article class="card ' + (n.imagem ? '' : 'card--text') + ' reveal" data-delay="' + (opts.delay || 0) + '">' +
        media +
        '<div class="card__body">' +
          '<div class="card__meta">' + (n.imagem ? '' : tag) +
            '<time datetime="' + esc(n.data) + '">' + esc(U.dataLonga(n.data)) + '</time>' + tagExemplo(n) + '</div>' +
          '<h3 class="card__title"><button type="button" data-news="' + esc(n.id) + '">' + esc(n.titulo) + '</button></h3>' +
          '<p class="card__excerpt">' + esc(n.resumo) + '</p>' +
          '<span class="card__foot" aria-hidden="true">Ler mais ' + I.arrow() + '</span>' +
        '</div>' +
      '</article>';
  }

  /* ---------- Evento ---------- */
  function eventItem(e, opts) {
    opts = opts || {};
    var d = U.parseData(e.data);
    var cat = U.CATEGORIAS[e.categoria] || 'Evento';
    var passado = e.data < U.hojeISO();
    var local = e.local ? esc(e.local) : '<em>Local a definir</em>';
    return '' +
      '<article class="event ' + (passado ? 'event--past' : '') + ' reveal" data-delay="' + (opts.delay || 0) + '">' +
        '<div class="event__date" aria-hidden="true"><span class="event__day">' + (d ? d.getDate() : '--') + '</span>' +
          '<span class="event__month">' + (d ? U.MESES_CURTOS[d.getMonth()] : '') + '</span></div>' +
        '<div>' +
          '<div class="card__meta"><span class="tag tag--' + esc(e.categoria) + '">' + esc(cat) + '</span>' + tagExemplo(e) + '</div>' +
          '<h3 class="event__title">' + esc(e.titulo) + '</h3>' +
          '<div class="event__info">' +
            '<span>' + I.calendar() + '<time datetime="' + esc(e.data) + '">' + esc(U.diaSemana(e.data)) + ', ' + esc(U.dataLonga(e.data)) + '</time></span>' +
            '<span>' + I.clock() + esc(U.horario(e)) + '</span>' +
            '<span>' + I.pin() + local + '</span>' +
          '</div>' +
          (opts.descricao && e.descricao ? '<p class="muted" style="margin:.6rem 0 0">' + esc(e.descricao) + '</p>' : '') +
        '</div>' +
      '</article>';
  }

  /* ---------- Item de galeria ---------- */
  function galleryItem(g, i) {
    return '' +
      '<button type="button" class="gallery-item reveal" data-delay="' + (i % 3) + '" data-index="' + i + '" aria-label="Ampliar imagem: ' + esc(g.titulo) + '">' +
        '<img src="' + esc(src(g.imagem)) + '" alt="' + esc(g.alt || g.titulo) + '" loading="lazy" decoding="async" width="800" height="600">' +
        '<span class="zoom" aria-hidden="true">' + I.zoom() + '</span>' +
        '<span class="gallery-item__cap"><strong>' + esc(g.titulo) + '</strong><small>' + esc(g.categoria || '') + (g.exemplo ? ' · Imagem ilustrativa' : '') + '</small></span>' +
      '</button>';
  }

  /* ---------- Modal de notícia ---------- */
  var modal;
  function getModal() {
    if (modal) return modal;
    modal = document.createElement('dialog');
    modal.className = 'modal';
    modal.setAttribute('aria-labelledby', 'modal-titulo');
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
    modal.addEventListener('close', function () {
      if (modal._onClose) modal._onClose();
    });
    return modal;
  }

  function openNews(n, onClose) {
    var m = getModal();
    var tipo = U.TIPOS[n.tipo] || 'Notícia';
    m.innerHTML = '' +
      '<button type="button" class="modal__close" aria-label="Fechar">' + I.close() + '</button>' +
      (n.imagem ? '<div class="modal__media"><img src="' + esc(src(n.imagem)) + '" alt=""></div>' : '') +
      '<div class="modal__body">' +
        '<div class="card__meta"><span class="tag tag--' + esc(n.tipo) + '">' + esc(tipo) + '</span>' +
          '<time datetime="' + esc(n.data) + '">' + esc(U.dataLonga(n.data)) + '</time>' + tagExemplo(n) + '</div>' +
        '<h2 id="modal-titulo" style="margin-top:.8rem">' + esc(n.titulo) + '</h2>' +
        '<p class="lead">' + esc(n.resumo) + '</p>' +
        '<div class="modal__content"><p>' + esc(n.conteudo || '') + '</p></div>' +
      '</div>';
    m._onClose = onClose || null;
    m.querySelector('.modal__close').addEventListener('click', function () { m.close(); });
    m.showModal();
    m.scrollTop = 0;
  }

  /* ---------- Lightbox ---------- */
  var lb, lbItens = [], lbIdx = 0;
  function getLightbox() {
    if (lb) return lb;
    lb = document.createElement('dialog');
    lb.className = 'lightbox';
    lb.setAttribute('aria-label', 'Visualização ampliada da imagem');
    lb.innerHTML = '' +
      '<div class="lightbox__inner">' +
        '<figure><img alt=""><figcaption class="lightbox__caption"></figcaption></figure>' +
      '</div>' +
      '<button type="button" class="lightbox__btn lightbox__close" aria-label="Fechar">' + I.close() + '</button>' +
      '<button type="button" class="lightbox__btn lightbox__btn--prev" aria-label="Imagem anterior">' + I.arrowLeft() + '</button>' +
      '<button type="button" class="lightbox__btn lightbox__btn--next" aria-label="Próxima imagem">' + I.arrow() + '</button>';
    document.body.appendChild(lb);
    lb.querySelector('.lightbox__close').addEventListener('click', function () { lb.close(); });
    lb.querySelector('.lightbox__btn--prev').addEventListener('click', function () { show(lbIdx - 1); });
    lb.querySelector('.lightbox__btn--next').addEventListener('click', function () { show(lbIdx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lightbox__inner')) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(lbIdx - 1);
      if (e.key === 'ArrowRight') show(lbIdx + 1);
    });
    var x0 = null;
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(lbIdx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    return lb;
  }
  function show(i) {
    var n = lbItens.length;
    if (!n) return;
    lbIdx = (i + n) % n;
    var g = lbItens[lbIdx];
    var img = lb.querySelector('img');
    img.src = src(g.imagem);
    img.alt = g.alt || g.titulo;
    lb.querySelector('.lightbox__caption').innerHTML = esc(g.titulo) +
      '<small>' + esc(g.categoria || '') + (g.exemplo ? ' · Imagem ilustrativa (substituir por foto real)' : '') + ' · ' + (lbIdx + 1) + ' de ' + n + '</small>';
    var multi = n > 1;
    lb.querySelector('.lightbox__btn--prev').hidden = !multi;
    lb.querySelector('.lightbox__btn--next').hidden = !multi;
  }
  function openLightbox(itens, i) {
    lbItens = itens;
    getLightbox();
    show(i);
    lb.showModal();
  }

  window.AMA.ui = {
    src: src, newsCard: newsCard, eventItem: eventItem, galleryItem: galleryItem,
    openNews: openNews, openLightbox: openLightbox
  };
})();
