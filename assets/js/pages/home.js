/* Página inicial */
(function () {
  'use strict';
  var A = window.AMA, U = A.utils, UI = A.ui, esc = U.esc, I = U.icons;

  function proximosEventos() {
    var hoje = U.hojeISO();
    return A.store.list('eventos')
      .filter(function (e) { return e.data >= hoje; })
      .sort(function (a, b) { return a.data.localeCompare(b.data); });
  }
  function noticiasRecentes() {
    return A.store.list('noticias').sort(function (a, b) {
      if (!!b.destaque !== !!a.destaque) return b.destaque ? 1 : -1;
      return b.data.localeCompare(a.data);
    });
  }

  function renderHero() {
    var prox = proximosEventos()[0];
    var elA = U.qs('#hero-evento');
    if (elA) {
      elA.innerHTML = prox
        ? '<span class="icon-badge">' + I.calendar() + '</span><span><small>Próximo encontro</small><strong>' + esc(prox.titulo) + '</strong><span class="muted">' + esc(U.dataCurta(prox.data)) + ' · ' + esc(U.horario(prox)) + '</span></span>'
        : '<span class="icon-badge">' + I.calendar() + '</span><span><small>Agenda</small><strong>Nenhum evento agendado</strong><span class="muted">Confira a página de eventos</span></span>';
    }
    var com = A.store.list('noticias').filter(function (n) { return n.tipo === 'comunicado'; })
      .sort(function (a, b) { return b.data.localeCompare(a.data); })[0];
    var elB = U.qs('#hero-comunicado');
    if (elB) {
      elB.hidden = !com;
      if (com) {
        elB.innerHTML = '<span class="icon-badge icon-badge--navy">' + I.megaphone() + '</span><span><small>Último comunicado</small><strong>' + esc(com.titulo) + '</strong></span>';
        elB.href = 'noticias.html?id=' + encodeURIComponent(com.id);
      }
    }
  }

  function renderApresentacao() {
    var inst = A.store.getDoc('institucional');
    var el = U.qs('#home-apresentacao');
    if (el) el.textContent = inst.apresentacao || '';
  }

  function renderNoticias() {
    var el = U.qs('#home-noticias');
    if (!el) return;
    var lista = noticiasRecentes().slice(0, 3);
    el.innerHTML = lista.length
      ? lista.map(function (n, i) { return UI.newsCard(n, { delay: i }); }).join('')
      : '<div class="empty"><strong>Nenhuma publicação ainda</strong>As notícias e comunicados aparecerão aqui.</div>';
    A.layout.reveal(el);
  }

  function renderEventos() {
    var el = U.qs('#home-eventos');
    if (!el) return;
    var lista = proximosEventos().slice(0, 3);
    el.innerHTML = lista.length
      ? lista.map(function (e, i) { return UI.eventItem(e, { delay: i }); }).join('')
      : '<div class="empty"><strong>Sem eventos agendados</strong>Novas datas serão divulgadas em breve.</div>';
    A.layout.reveal(el);
  }

  var galeria = [];
  function renderGaleria() {
    var el = U.qs('#home-galeria');
    if (!el) return;
    galeria = A.store.list('galeria').slice(0, 5);
    el.innerHTML = galeria.map(UI.galleryItem).join('');
    A.layout.reveal(el);
  }

  function renderTudo() {
    renderHero(); renderApresentacao(); renderNoticias(); renderEventos(); renderGaleria();
  }

  /* Compartilhar a campanha Minha Sede, Minha Toca */
  function compartilhar() {
    var url = location.href.split('#')[0] + '#minha-toca';
    var texto = 'Ajude a construir a sede da Capivara AMA no Mato Alto (Laguna/SC)! Pix CNPJ ' + (U.config().pix || '') + '. Saiba mais: ' + url;
    if (navigator.share) {
      navigator.share({ title: 'Minha Sede, Minha Toca', text: texto, url: url }).catch(function () { copiar(texto); });
    } else { copiar(texto); }
  }
  function copiar(texto) {
    var feito = function () { A.layout.toast('Mensagem da campanha copiada. É só colar no WhatsApp!'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(feito, function () { fallback(texto); feito(); });
    } else { fallback(texto); feito(); }
  }
  function fallback(t) {
    var ta = document.createElement('textarea');
    ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (err) { /* ignora */ }
    ta.remove();
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-share-toca]')) { compartilhar(); return; }
    var b = e.target.closest('[data-news]');
    if (b) {
      var n = A.store.get('noticias', b.getAttribute('data-news'));
      if (n) UI.openNews(n);
      return;
    }
    var g = e.target.closest('#home-galeria .gallery-item');
    if (g) UI.openLightbox(galeria, Number(g.getAttribute('data-index')));
  });

  renderTudo();
  A.store.subscribe(renderTudo);
})();
