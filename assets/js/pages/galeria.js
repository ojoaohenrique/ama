/* Página de galeria */
(function () {
  'use strict';
  var A = window.AMA, U = A.utils, UI = A.ui, esc = U.esc;

  var grid = U.qs('#grade-galeria');
  var chips = U.qs('#filtro-galeria');
  var categoria = 'Todas';
  var visiveis = [];

  function render() {
    var todas = A.store.list('galeria');
    var cats = ['Todas'];
    todas.forEach(function (g) { if (g.categoria && cats.indexOf(g.categoria) === -1) cats.push(g.categoria); });
    if (cats.indexOf(categoria) === -1) categoria = 'Todas';
    chips.innerHTML = cats.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (c === categoria) + '">' + esc(c) + '</button>';
    }).join('');
    visiveis = todas.filter(function (g) { return categoria === 'Todas' || g.categoria === categoria; });
    grid.innerHTML = visiveis.length
      ? visiveis.map(UI.galleryItem).join('')
      : '<div class="empty" style="grid-column:1/-1"><strong>Nenhuma imagem</strong>As fotografias das atividades aparecerão aqui.</div>';
    U.qs('#aviso-ilustrativas').hidden = !todas.some(function (g) { return g.exemplo; });
    A.layout.reveal(grid);
  }

  chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (!b) return;
    categoria = b.getAttribute('data-cat');
    render();
  });
  grid.addEventListener('click', function (e) {
    var item = e.target.closest('.gallery-item');
    if (item) UI.openLightbox(visiveis, Number(item.getAttribute('data-index')));
  });

  render();
  A.store.subscribe(render);
})();
