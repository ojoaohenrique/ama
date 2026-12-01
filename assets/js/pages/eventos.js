/* Página de eventos: calendário + lista */
(function () {
  'use strict';
  var A = window.AMA, U = A.utils, UI = A.ui, I = U.icons;

  var hoje = new Date();
  var estado = { ano: hoje.getFullYear(), mes: hoje.getMonth(), dia: null, categoria: 'todas' };

  var cal = U.qs('#calendario');
  var lista = U.qs('#lista-eventos');
  var passados = U.qs('#eventos-passados');
  var titulo = U.qs('#titulo-lista');
  var chips = U.qs('#filtro-categoria');
  var limpar = U.qs('#limpar-dia');

  function iso(a, m, d) { return a + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); }

  function eventos() {
    return A.store.list('eventos')
      .filter(function (e) { return estado.categoria === 'todas' || e.categoria === estado.categoria; })
      .sort(function (a, b) { return a.data.localeCompare(b.data); });
  }

  function renderCalendario() {
    var evs = eventos();
    var datas = {};
    evs.forEach(function (e) { datas[e.data] = (datas[e.data] || 0) + 1; });
    var primeiro = new Date(estado.ano, estado.mes, 1);
    var inicio = primeiro.getDay();
    var diasMes = new Date(estado.ano, estado.mes + 1, 0).getDate();
    var diasAnt = new Date(estado.ano, estado.mes, 0).getDate();
    var hojeIso = U.hojeISO();

    var html = '<div class="calendar__head">' +
      '<h2 id="cal-titulo" aria-live="polite">' + U.MESES[estado.mes] + ' ' + estado.ano + '</h2>' +
      '<div class="calendar__nav">' +
        '<button type="button" class="icon-btn" data-nav="-1" aria-label="Mês anterior">' + I.arrowLeft() + '</button>' +
        '<button type="button" class="icon-btn" data-nav="1" aria-label="Próximo mês">' + I.arrow() + '</button>' +
      '</div></div>' +
      '<div class="calendar__grid" role="grid" aria-labelledby="cal-titulo">';
    ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'].forEach(function (d) { html += '<div class="calendar__dow" aria-hidden="true">' + d + '</div>'; });
    for (var i = 0; i < inicio; i++) html += '<span class="calendar__day is-out" aria-hidden="true">' + (diasAnt - inicio + 1 + i) + '</span>';
    for (var d = 1; d <= diasMes; d++) {
      var di = iso(estado.ano, estado.mes, d);
      var n = datas[di] || 0;
      var cls = 'calendar__day' + (n ? ' has-event' : '') + (di === hojeIso ? ' is-today' : '');
      var label = d + ' de ' + U.MESES[estado.mes] + (n ? ', ' + n + (n > 1 ? ' eventos' : ' evento') : ', sem eventos');
      html += '<button type="button" class="' + cls + '" data-dia="' + di + '" aria-pressed="' + (estado.dia === di) + '" aria-label="' + label + '"' + (n ? '' : ' tabindex="-1"') + '>' + d + '</button>';
    }
    var total = inicio + diasMes;
    for (var r = 1; total % 7 !== 0; r++, total++) html += '<span class="calendar__day is-out" aria-hidden="true">' + r + '</span>';
    html += '</div><div class="calendar__legend"><span><i style="background:var(--green-100);box-shadow:inset 0 0 0 1px var(--green-400)"></i>Dia com evento</span><span><i style="box-shadow:inset 0 0 0 2px var(--navy-700)"></i>Hoje</span></div>';
    cal.innerHTML = html;
  }

  function renderChips() {
    var defs = [['todas', 'Todos'], ['reuniao', 'Reuniões'], ['evento', 'Eventos comunitários'], ['campanha', 'Campanhas']];
    chips.innerHTML = defs.map(function (d) {
      return '<button type="button" class="chip" data-cat="' + d[0] + '" aria-pressed="' + (estado.categoria === d[0]) + '">' + d[1] + '</button>';
    }).join('');
  }

  function renderListas() {
    var hojeIso = U.hojeISO();
    var evs = eventos();
    var futuros, rotulo;
    if (estado.dia) {
      futuros = evs.filter(function (e) { return e.data === estado.dia; });
      rotulo = 'Eventos em ' + U.dataLonga(estado.dia);
    } else {
      futuros = evs.filter(function (e) { return e.data >= hojeIso; });
      rotulo = 'Próximos eventos';
    }
    titulo.textContent = rotulo;
    limpar.hidden = !estado.dia;
    lista.innerHTML = futuros.length
      ? futuros.map(function (e, i) { return UI.eventItem(e, { delay: i % 3, descricao: true }); }).join('')
      : '<div class="empty"><strong>Nenhum evento ' + (estado.dia ? 'nesta data' : 'agendado') + '</strong>Novas datas serão divulgadas pela diretoria.</div>';

    var antigos = evs.filter(function (e) { return e.data < hojeIso; }).reverse();
    U.qs('#bloco-passados').hidden = !antigos.length || !!estado.dia;
    passados.innerHTML = antigos.map(function (e) { return UI.eventItem(e, { descricao: true }); }).join('');
    A.layout.reveal(lista);
    A.layout.reveal(passados);
  }

  function render() { renderChips(); renderCalendario(); renderListas(); }

  cal.addEventListener('click', function (e) {
    var nav = e.target.closest('[data-nav]');
    if (nav) {
      estado.mes += Number(nav.getAttribute('data-nav'));
      if (estado.mes < 0) { estado.mes = 11; estado.ano--; }
      if (estado.mes > 11) { estado.mes = 0; estado.ano++; }
      renderCalendario();
      return;
    }
    var dia = e.target.closest('[data-dia]');
    if (dia) {
      var v = dia.getAttribute('data-dia');
      estado.dia = estado.dia === v ? null : v;
      renderCalendario(); renderListas();
      var alvo = cal.querySelector('[data-dia="' + v + '"]');
      if (alvo) alvo.focus();
    }
  });
  chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (!b) return;
    estado.categoria = b.getAttribute('data-cat');
    render();
  });
  limpar.addEventListener('click', function () { estado.dia = null; renderCalendario(); renderListas(); });

  render();
  A.store.subscribe(render);
})();
