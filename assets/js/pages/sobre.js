/* Página Sobre a AMA */
(function () {
  'use strict';
  var A = window.AMA, U = A.utils, UI = A.ui, esc = U.esc, I = U.icons;
  var ICONES_VALORES = [I.eye, I.users, I.handshake, I.heart, I.leaf, I.list];

  function render() {
    var inst = A.store.getDoc('institucional');

    U.qsa('[data-prov-inst]').forEach(function (el) { el.hidden = !inst.provisorio; });
    U.qs('#historia-texto').textContent = inst.historia || '';

    U.qs('#linha-do-tempo').innerHTML = (inst.linhaDoTempo || []).map(function (t) {
      return '<li><span class="tag">' + esc(t.ano) + '</span><strong>' + esc(t.titulo) + '</strong><span class="muted">' + esc(t.texto) + '</span></li>';
    }).join('');

    U.qs('#missao').textContent = inst.missao || 'A definir.';
    U.qs('#visao').textContent = inst.visao || 'A definir.';
    U.qs('#objetivos').innerHTML = (inst.objetivos || []).map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('');

    U.qs('#valores').innerHTML = (inst.valores || []).map(function (v, i) {
      return '<div class="value reveal" data-delay="' + (i % 3) + '"><h3>' + ICONES_VALORES[i % ICONES_VALORES.length]() + esc(v.titulo) + '</h3><p>' + esc(v.texto) + '</p></div>';
    }).join('');

    var proj = U.qs('#projetos');
    if (proj) {
      var lista = A.store.getDoc('projetos');
      lista = Array.isArray(lista) ? lista : (window.AMA_SEED.projetos || []);
      proj.innerHTML = lista.map(function (p, i) {
        var icone = I[p.icone] || I.sparkle;
        return '<article class="project reveal" data-delay="' + (i % 3) + '"><span class="icon-badge">' + icone() + '</span>' +
          '<div><h3>' + esc(p.nome) + '</h3><p>' + esc(p.texto) + '</p></div></article>';
      }).join('');
    }

    U.qs('#diretoria').innerHTML = A.store.list('diretoria').map(function (m, i) {
      var nome = (m.nome || '').trim();
      return '<article class="member reveal" data-delay="' + (i % 3) + '">' +
        '<div class="member__avatar">' + (m.foto ? '<img src="' + esc(UI.src(m.foto)) + '" alt="Foto de ' + esc(nome || m.cargo) + '">' : I.user()) + '</div>' +
        '<div class="member__role">' + esc(m.cargo) + '</div>' +
        '<div class="member__name' + (nome ? '' : ' is-pending') + '">' + esc(nome || 'Nome a definir') + '</div>' +
        (m.descricao ? '<p>' + esc(m.descricao) + '</p>' : '') +
      '</article>';
    }).join('');

    A.layout.reveal(document);
  }

  render();
  A.store.subscribe(render);
})();
