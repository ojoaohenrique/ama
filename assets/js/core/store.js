/* =========================================================
   store.js · CAMADA DE DADOS
   ---------------------------------------------------------
   Nesta primeira versão os dados ficam no navegador
   (localStorage), partindo do conteúdo de seed.js.

   Todo o site e o painel usam SOMENTE esta interface:
     AMA.store.list(colecao)          -> array
     AMA.store.get(colecao, id)       -> item | null
     AMA.store.save(colecao, item)    -> item salvo (cria id se faltar)
     AMA.store.remove(colecao, id)
     AMA.store.getDoc(nome)           -> objeto ('config' | 'institucional')
     AMA.store.saveDoc(nome, objeto)
     AMA.store.exportJSON() / importJSON(texto) / reset()
     AMA.store.subscribe(fn)          -> avisa quando os dados mudam

   Para integrar com banco de dados no futuro, basta trocar a
   implementação destas funções por chamadas a uma API REST
   (ver README.md → "Integração futura").
   ========================================================= */
(function () {
  'use strict';

  var KEY = 'ama:dados:v4';
  var COLECOES = ['noticias', 'eventos', 'galeria', 'diretoria'];
  var DOCS = ['config', 'institucional'];
  var listeners = [];

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function merge(salvo) {
    var base = clone(window.AMA_SEED);
    DOCS.forEach(function (k) { base[k] = Object.assign(base[k] || {}, salvo[k] || {}); });
    COLECOES.forEach(function (k) { if (Array.isArray(salvo[k])) base[k] = salvo[k]; });
    return base;
  }

  function ler() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return merge(JSON.parse(raw));
    } catch (e) {
      console.warn('[AMA] Não foi possível ler os dados salvos. Usando conteúdo padrão.', e);
    }
    return clone(window.AMA_SEED);
  }

  var state = ler();

  function persistir(anterior) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      state = anterior;
      throw new Error('Não foi possível salvar: o espaço de armazenamento do navegador acabou. Tente usar imagens menores.');
    }
    emitir();
  }

  function emitir() { listeners.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }

  function checarColecao(c) {
    if (COLECOES.indexOf(c) === -1) throw new Error('Coleção desconhecida: ' + c);
  }

  function gerarId(prefixo) {
    return prefixo + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  var store = {
    colecoes: COLECOES.slice(),

    list: function (c) { checarColecao(c); return clone(state[c]); },

    get: function (c, id) {
      checarColecao(c);
      var item = state[c].find(function (i) { return i.id === id; });
      return item ? clone(item) : null;
    },

    save: function (c, item) {
      checarColecao(c);
      var anterior = clone(state);
      var novo = clone(item);
      if (!novo.id) novo.id = gerarId(c.slice(0, 3));
      var idx = state[c].findIndex(function (i) { return i.id === novo.id; });
      if (idx >= 0) state[c][idx] = novo; else state[c].unshift(novo);
      persistir(anterior);
      return clone(novo);
    },

    remove: function (c, id) {
      checarColecao(c);
      var anterior = clone(state);
      state[c] = state[c].filter(function (i) { return i.id !== id; });
      persistir(anterior);
    },

    move: function (c, id, delta) {
      checarColecao(c);
      var arr = state[c];
      var i = arr.findIndex(function (x) { return x.id === id; });
      var j = i + delta;
      if (i < 0 || j < 0 || j >= arr.length) return;
      var anterior = clone(state);
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      persistir(anterior);
    },

    getDoc: function (nome) { return clone(state[nome] || {}); },

    saveDoc: function (nome, obj) {
      if (DOCS.indexOf(nome) === -1) throw new Error('Documento desconhecido: ' + nome);
      var anterior = clone(state);
      state[nome] = Object.assign({}, state[nome], clone(obj));
      persistir(anterior);
    },

    hasLocalChanges: function () {
      try { return !!localStorage.getItem(KEY); } catch (e) { return false; }
    },

    exportJSON: function () {
      return JSON.stringify(Object.assign({ exportadoEm: new Date().toISOString() }, state), null, 2);
    },

    importJSON: function (texto) {
      var dados = JSON.parse(texto);
      if (!dados || typeof dados !== 'object' || !Array.isArray(dados.noticias)) {
        throw new Error('Arquivo inválido: não parece ser um backup do site da AMA.');
      }
      var anterior = clone(state);
      state = merge(dados);
      persistir(anterior);
    },

    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) { /* ignora */ }
      state = clone(window.AMA_SEED);
      emitir();
    },

    usageKB: function () {
      try { return Math.round((localStorage.getItem(KEY) || '').length / 1024); } catch (e) { return 0; }
    },

    subscribe: function (fn) { listeners.push(fn); }
  };

  /* Sincroniza abas abertas: editar no painel atualiza o site na hora. */
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { state = ler(); emitir(); }
  });

  window.AMA = window.AMA || {};
  window.AMA.store = store;
})();
