/* Página de notícias e comunicados */
(function () {
  'use strict';
  var A = window.AMA, U = A.utils, UI = A.ui;

  var estado = { tipo: 'todos', busca: '' };
  var grid = U.qs('#lista-noticias');
  var chips = U.qs('#filtro-tipo');
  var busca = U.qs('#busca-noticias');
  var contador = U.qs('#contador-noticias');

  function normalizar(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function todas() {
    return A.store.list('noticias').sort(function (a, b) { return b.data.localeCompare(a.data); });
  }

  function renderChips() {
    var lista = todas();
    var cont = { todos: lista.length, noticia: 0, comunicado: 0, melhoria: 0 };
    lista.forEach(function (n) { cont[n.tipo] = (cont[n.tipo] || 0) + 1; });
    var defs = [['todos', 'Todos'], ['comunicado', 'Comunicados'], ['noticia', 'Notícias'], ['melhoria', 'Melhorias e ações']];
    chips.innerHTML = defs.map(function (d) {
      return '<button type="button" class="chip" data-tipo="' + d[0] + '" aria-pressed="' + (estado.tipo === d[0]) + '">' +
        d[1] + '<span class="count">' + (cont[d[0]] || 0) + '</span></button>';
    }).join('');
  }

  function render() {
    renderChips();
    var q = normalizar(estado.busca);
    var lista = todas().filter(function (n) {
      if (estado.tipo !== 'todos' && n.tipo !== estado.tipo) return false;
      if (!q) return true;
      return normalizar(n.titulo + ' ' + n.resumo + ' ' + n.conteudo).indexOf(q) !== -1;
    });
    contador.textContent = lista.length === 1 ? '1 publicação encontrada' : lista.length + ' publicações encontradas';
    grid.innerHTML = lista.length
      ? lista.map(function (n, i) { return UI.newsCard(n, { delay: i % 3 }); }).join('')
      : '<div class="empty" style="grid-column:1/-1"><strong>Nenhuma publicação encontrada</strong>Tente outro termo de busca ou outro filtro.</div>';
    A.layout.reveal(grid);
  }

  chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tipo]');
    if (!b) return;
    estado.tipo = b.getAttribute('data-tipo');
    render();
  });
  busca.addEventListener('input', U.debounce(function () { estado.busca = busca.value; render(); }, 180));

  /* Abrir publicação (com link direto: noticias.html?id=...) */
  function abrir(id, atualizarUrl) {
    var n = A.store.get('noticias', id);
    if (!n) return;
    if (atualizarUrl) history.replaceState(null, '', '?id=' + encodeURIComponent(id));
    UI.openNews(n, function () { history.replaceState(null, '', location.pathname); });
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-news]');
    if (b) abrir(b.getAttribute('data-news'), true);
  });

  /* Filtro inicial via URL (?tipo=comunicado) */
  var params = new URLSearchParams(location.search);
  if (params.get('tipo')) estado.tipo = params.get('tipo');
  render();
  if (params.get('id')) abrir(params.get('id'), false);
  A.store.subscribe(render);
})();
