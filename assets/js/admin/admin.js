/* =========================================================
   admin.js · PAINEL ADMINISTRATIVO (protótipo)
   ---------------------------------------------------------
   - Sem autenticação nesta versão (ver README → Segurança).
   - Os dados são gravados pelo AMA.store (navegador). Trocar o
     store por uma API faz o painel funcionar com banco de dados
     sem alterar este arquivo.
   - Formulários e tabelas são gerados a partir dos ESQUEMAS
     abaixo: para adicionar um campo, basta incluí-lo no esquema.
   ========================================================= */
(function () {
  'use strict';
  var A = window.AMA, U = A.utils, UI = A.ui, I = U.icons, esc = U.esc;
  var main = U.qs('#admin-conteudo');

  /* ---------------- Esquemas das coleções ---------------- */
  var ESQUEMAS = {
    noticias: {
      titulo: 'Notícias e comunicados', singular: 'publicação', icone: 'megaphone',
      descricao: 'Publique notícias, comunicados oficiais e registros de melhorias.',
      ordenar: function (a, b) { return (b.data || '').localeCompare(a.data || ''); },
      campos: [
        { k: 'tipo', rotulo: 'Tipo', tipo: 'select', opcoes: U.TIPOS, obrigatorio: true, padrao: 'comunicado', meia: true },
        { k: 'data', rotulo: 'Data de publicação', tipo: 'date', obrigatorio: true, meia: true },
        { k: 'titulo', rotulo: 'Título', tipo: 'text', obrigatorio: true },
        { k: 'resumo', rotulo: 'Resumo', tipo: 'textarea', linhas: 2, obrigatorio: true, dica: 'Aparece nos cartões. Uma ou duas frases.' },
        { k: 'conteudo', rotulo: 'Texto completo', tipo: 'textarea', linhas: 8 },
        { k: 'imagem', rotulo: 'Imagem (opcional)', tipo: 'imagem' },
        { k: 'destaque', rotulo: 'Destacar no topo da página inicial', tipo: 'checkbox' },
        { k: 'exemplo', rotulo: 'Marcar como exemplo/provisório', tipo: 'checkbox' }
      ],
      colunas: [
        { rotulo: '', render: function (i) { return i.imagem ? '<img class="thumb" src="' + esc(UI.src(i.imagem)) + '" alt="">' : '<span class="thumb" style="display:inline-block"></span>'; }, classe: 'hide-sm' },
        { rotulo: 'Título', render: function (i) { return '<span class="t-title">' + esc(i.titulo) + '</span>' + (i.exemplo ? ' <span class="tag tag--prov">Exemplo</span>' : '') + (i.destaque ? ' <span class="tag tag--melhoria">Destaque</span>' : ''); } },
        { rotulo: 'Tipo', render: function (i) { return '<span class="tag tag--' + esc(i.tipo) + '">' + esc(U.TIPOS[i.tipo] || i.tipo) + '</span>'; }, classe: 'hide-sm' },
        { rotulo: 'Data', render: function (i) { return esc(U.dataCurta(i.data)); } }
      ]
    },
    eventos: {
      titulo: 'Eventos e reuniões', singular: 'evento', icone: 'calendar',
      descricao: 'Cadastre reuniões, eventos comunitários e campanhas.',
      ordenar: function (a, b) { return (a.data || '').localeCompare(b.data || ''); },
      campos: [
        { k: 'categoria', rotulo: 'Categoria', tipo: 'select', opcoes: U.CATEGORIAS, obrigatorio: true, padrao: 'reuniao', meia: true },
        { k: 'data', rotulo: 'Data', tipo: 'date', obrigatorio: true, meia: true },
        { k: 'titulo', rotulo: 'Título', tipo: 'text', obrigatorio: true },
        { k: 'horaInicio', rotulo: 'Início', tipo: 'time', meia: true },
        { k: 'horaFim', rotulo: 'Término', tipo: 'time', meia: true },
        { k: 'local', rotulo: 'Local', tipo: 'text', dica: 'Deixe em branco para exibir "Local a definir".' },
        { k: 'descricao', rotulo: 'Descrição', tipo: 'textarea', linhas: 4 },
        { k: 'exemplo', rotulo: 'Marcar como exemplo/provisório', tipo: 'checkbox' }
      ],
      colunas: [
        { rotulo: 'Data', render: function (i) { return '<strong>' + esc(U.dataCurta(i.data)) + '</strong>' + (i.data < U.hojeISO() ? '<br><small class="muted">realizado</small>' : ''); } },
        { rotulo: 'Título', render: function (i) { return '<span class="t-title">' + esc(i.titulo) + '</span>' + (i.exemplo ? ' <span class="tag tag--prov">Exemplo</span>' : ''); } },
        { rotulo: 'Categoria', render: function (i) { return '<span class="tag tag--' + esc(i.categoria) + '">' + esc(U.CATEGORIAS[i.categoria] || i.categoria) + '</span>'; }, classe: 'hide-sm' },
        { rotulo: 'Horário', render: function (i) { return esc(U.horario(i)); }, classe: 'hide-sm' }
      ]
    },
    galeria: {
      titulo: 'Galeria de fotos', singular: 'foto', icone: 'image',
      descricao: 'Envie fotografias das atividades. A ordem da lista é a ordem exibida no site.',
      ordenavel: true,
      campos: [
        { k: 'imagem', rotulo: 'Fotografia', tipo: 'imagem', obrigatorio: true },
        { k: 'titulo', rotulo: 'Legenda', tipo: 'text', obrigatorio: true },
        { k: 'categoria', rotulo: 'Categoria', tipo: 'text', lista: ['Reuniões', 'Eventos', 'Ações comunitárias', 'Campanhas'], obrigatorio: true, meia: true },
        { k: 'alt', rotulo: 'Descrição para acessibilidade', tipo: 'text', dica: 'Descreva a imagem para pessoas com deficiência visual.', meia: true },
        { k: 'exemplo', rotulo: 'Imagem ilustrativa (não é foto real)', tipo: 'checkbox' }
      ],
      colunas: [
        { rotulo: '', render: function (i) { return '<img class="thumb" src="' + esc(UI.src(i.imagem)) + '" alt="">'; } },
        { rotulo: 'Legenda', render: function (i) { return '<span class="t-title">' + esc(i.titulo) + '</span>' + (i.exemplo ? ' <span class="tag tag--prov">Ilustrativa</span>' : ''); } },
        { rotulo: 'Categoria', render: function (i) { return esc(i.categoria); }, classe: 'hide-sm' }
      ]
    },
    diretoria: {
      titulo: 'Diretoria', singular: 'membro', icone: 'users',
      descricao: 'Cargos e membros exibidos na página "Sobre a AMA". A ordem da lista é a ordem do site.',
      ordenavel: true,
      campos: [
        { k: 'cargo', rotulo: 'Cargo', tipo: 'text', obrigatorio: true, meia: true },
        { k: 'nome', rotulo: 'Nome', tipo: 'text', dica: 'Em branco aparece "Nome a definir".', meia: true },
        { k: 'descricao', rotulo: 'Breve descrição (opcional)', tipo: 'textarea', linhas: 2 },
        { k: 'foto', rotulo: 'Foto (opcional)', tipo: 'imagem' }
      ],
      colunas: [
        { rotulo: 'Cargo', render: function (i) { return '<span class="t-title">' + esc(i.cargo) + '</span>'; } },
        { rotulo: 'Nome', render: function (i) { return i.nome ? esc(i.nome) : '<em class="muted">a definir</em>'; } }
      ]
    }
  };

  /* ---------------- Utilidades do painel ---------------- */
  function toast(m) { A.layout.toast(m); }

  function tentar(fn, msgOk) {
    try { fn(); if (msgOk) toast(msgOk); return true; }
    catch (e) { alertar('Não foi possível salvar', e.message); return false; }
  }

  var dlgConfirm = U.qs('#dlg-confirm');
  function confirmar(titulo, texto, rotuloOk) {
    return new Promise(function (resolve) {
      dlgConfirm.innerHTML = '<h2>' + esc(titulo) + '</h2><p class="muted">' + esc(texto) + '</p>' +
        '<div class="actions"><button type="button" class="btn btn--ghost btn--sm" data-r="0">Cancelar</button>' +
        '<button type="button" class="btn btn--danger btn--sm" data-r="1">' + esc(rotuloOk || 'Confirmar') + '</button></div>';
      var done = function (v) { dlgConfirm.close(); resolve(v); };
      dlgConfirm.querySelector('[data-r="0"]').onclick = function () { done(false); };
      dlgConfirm.querySelector('[data-r="1"]').onclick = function () { done(true); };
      dlgConfirm.oncancel = function () { resolve(false); };
      dlgConfirm.showModal();
    });
  }
  function alertar(titulo, texto) {
    dlgConfirm.innerHTML = '<h2>' + esc(titulo) + '</h2><p class="muted">' + esc(texto) + '</p><div class="actions"><button type="button" class="btn btn--sm">Entendi</button></div>';
    dlgConfirm.querySelector('button').onclick = function () { dlgConfirm.close(); };
    dlgConfirm.showModal();
  }

  /* Reduz a imagem antes de guardar (economiza espaço) */
  function lerImagem(arquivo) {
    return new Promise(function (resolve, reject) {
      if (!/^image\//.test(arquivo.type)) return reject(new Error('Selecione um arquivo de imagem.'));
      var leitor = new FileReader();
      leitor.onerror = function () { reject(new Error('Não foi possível ler o arquivo.')); };
      leitor.onload = function () {
        if (arquivo.type === 'image/svg+xml') return resolve(leitor.result);
        var img = new Image();
        img.onload = function () {
          var max = 1400, w = img.width, h = img.height;
          if (w > max || h > max) { var r = Math.min(max / w, max / h); w = Math.round(w * r); h = Math.round(h * r); }
          var c = document.createElement('canvas'); c.width = w; c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          resolve(c.toDataURL('image/jpeg', 0.8));
        };
        img.onerror = function () { reject(new Error('Imagem inválida.')); };
        img.src = leitor.result;
      };
      leitor.readAsDataURL(arquivo);
    });
  }

  /* ---------------- Gerador de campos ---------------- */
  function campoHTML(c, valor) {
    var id = 'f-' + c.k;
    var req = c.obrigatorio ? ' required' : '';
    var estrela = c.obrigatorio ? ' <span class="req" aria-hidden="true">*</span>' : '';
    var dica = c.dica ? '<span class="hint">' + esc(c.dica) + '</span>' : '';
    var v = valor == null ? '' : valor;
    if (c.tipo === 'checkbox') {
      return '<label class="check"><input type="checkbox" name="' + c.k + '"' + (v ? ' checked' : '') + '> <span>' + esc(c.rotulo) + '</span></label>';
    }
    if (c.tipo === 'imagem') {
      return '<div class="field" data-img="' + c.k + '"><span class="label">' + esc(c.rotulo) + estrela + '</span>' +
        '<div class="img-field"><div class="img-field__preview">' + (v ? '<img src="' + esc(UI.src(v)) + '" alt="">' : I.image()) + '</div>' +
        '<div class="img-field__ctrl"><input type="hidden" name="' + c.k + '" value="' + esc(v) + '"' + (c.obrigatorio ? ' data-required="1"' : '') + '>' +
        '<div class="row"><span class="btn btn--ghost btn--sm file-btn">' + I.upload() + 'Enviar imagem<input type="file" accept="image/*" aria-label="Enviar imagem"></span>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-limpar-img>' + I.trash() + 'Remover</button></div>' +
        '<span class="hint">JPG, PNG ou SVG. A imagem é reduzida automaticamente.</span>' +
        '<span class="error" data-erro></span></div></div></div>';
    }
    var ctrl;
    if (c.tipo === 'select') {
      ctrl = '<select id="' + id + '" name="' + c.k + '"' + req + '>' + Object.keys(c.opcoes).map(function (o) {
        return '<option value="' + esc(o) + '"' + (o === v ? ' selected' : '') + '>' + esc(c.opcoes[o]) + '</option>';
      }).join('') + '</select>';
    } else if (c.tipo === 'textarea') {
      ctrl = '<textarea id="' + id + '" name="' + c.k + '" rows="' + (c.linhas || 4) + '"' + req + ' style="min-height:auto">' + esc(v) + '</textarea>';
    } else {
      var lista = c.lista ? ' list="dl-' + c.k + '"' : '';
      ctrl = '<input id="' + id + '" name="' + c.k + '" type="' + c.tipo + '" value="' + esc(v) + '"' + req + lista + '>' +
        (c.lista ? '<datalist id="dl-' + c.k + '">' + c.lista.map(function (o) { return '<option value="' + esc(o) + '">'; }).join('') + '</datalist>' : '');
    }
    return '<div class="field"><label for="' + id + '">' + esc(c.rotulo) + estrela + '</label>' + ctrl + dica + '</div>';
  }

  function formularioHTML(campos, item) {
    var html = '', meia = [];
    function flush() { if (meia.length) { html += '<div class="form-2">' + meia.join('') + '</div>'; meia = []; } }
    campos.forEach(function (c) {
      var h = campoHTML(c, item[c.k]);
      if (c.meia) { meia.push(h); if (meia.length === 2) flush(); }
      else { flush(); html += h; }
    });
    flush();
    return html;
  }

  function ligarImagens(root) {
    U.qsa('[data-img]', root).forEach(function (box) {
      var hidden = box.querySelector('input[type=hidden]');
      var prev = box.querySelector('.img-field__preview');
      var erro = box.querySelector('[data-erro]');
      box.querySelector('input[type=file]').addEventListener('change', function (e) {
        var f = e.target.files[0];
        if (!f) return;
        erro.textContent = 'Processando...';
        lerImagem(f).then(function (data) {
          hidden.value = data;
          prev.innerHTML = '<img src="' + data + '" alt="">';
          erro.textContent = '';
        }, function (err) { erro.textContent = err.message; });
      });
      box.querySelector('[data-limpar-img]').addEventListener('click', function () {
        hidden.value = ''; prev.innerHTML = I.image();
      });
    });
  }

  function lerFormulario(form, campos) {
    var dados = {}, erros = [];
    campos.forEach(function (c) {
      var el = form.elements[c.k];
      if (!el) return;
      var v = c.tipo === 'checkbox' ? el.checked : String(el.value).trim();
      if (c.obrigatorio && !v) erros.push(c.rotulo);
      dados[c.k] = v;
    });
    return { dados: dados, erros: erros };
  }

  /* ---------------- Gaveta de edição (CRUD) ---------------- */
  var drawer = U.qs('#dlg-editar');

  function abrirEditor(colecao, id) {
    var esq = ESQUEMAS[colecao];
    var item = id ? A.store.get(colecao, id) : {};
    if (!id) esq.campos.forEach(function (c) {
      if (c.padrao) item[c.k] = c.padrao;
      if (c.tipo === 'date') item[c.k] = U.hojeISO();
    });
    drawer.innerHTML =
      '<form class="drawer__form" novalidate style="display:contents">' +
        '<div class="drawer__head"><h2>' + (id ? 'Editar ' : 'Nova ') + esc(esq.singular) + '</h2>' +
          '<button type="button" class="icon-btn" data-fechar aria-label="Fechar">' + I.close() + '</button></div>' +
        '<div class="drawer__body">' + formularioHTML(esq.campos, item) + '<p class="error" data-erros role="alert"></p></div>' +
        '<div class="drawer__foot"><button type="button" class="btn btn--ghost" data-fechar>Cancelar</button>' +
          '<button type="submit" class="btn btn--green">' + I.check() + 'Salvar</button></div>' +
      '</form>';
    ligarImagens(drawer);
    U.qsa('[data-fechar]', drawer).forEach(function (b) { b.onclick = function () { drawer.close(); }; });
    drawer.querySelector('form').onsubmit = function (e) {
      e.preventDefault();
      var r = lerFormulario(e.target, esq.campos);
      if (r.erros.length) {
        drawer.querySelector('[data-erros]').textContent = 'Preencha os campos obrigatórios: ' + r.erros.join(', ') + '.';
        return;
      }
      var novo = Object.assign(item, r.dados);
      if (id) novo.id = id;
      if (tentar(function () { A.store.save(colecao, novo); }, 'Salvo com sucesso.')) {
        drawer.close();
        render();
      }
    };
    drawer.showModal();
    var primeiro = drawer.querySelector('.drawer__body input:not([type=hidden]):not([type=file]), .drawer__body select, .drawer__body textarea');
    if (primeiro) primeiro.focus();
  }

  /* ---------------- Telas ---------------- */
  function cabecalho(titulo, descricao, acoes) {
    return '<div class="admin-top"><div><h1>' + esc(titulo) + '</h1><p>' + esc(descricao) + '</p></div>' +
      '<div class="admin-actions">' + (acoes || '') + '</div></div>';
  }

  function telaColecao(colecao) {
    var esq = ESQUEMAS[colecao];
    var itens = A.store.list(colecao);
    if (esq.ordenar) itens.sort(esq.ordenar);
    var linhas = itens.map(function (it, idx) {
      var mover = esq.ordenavel
        ? '<button type="button" class="icon-btn" data-mover="-1" data-id="' + esc(it.id) + '" aria-label="Mover para cima"' + (idx === 0 ? ' disabled' : '') + '>' + I.up() + '</button>' +
          '<button type="button" class="icon-btn" data-mover="1" data-id="' + esc(it.id) + '" aria-label="Mover para baixo"' + (idx === itens.length - 1 ? ' disabled' : '') + '>' + I.down() + '</button>'
        : '';
      return '<tr>' + esq.colunas.map(function (c) { return '<td class="' + (c.classe || '') + '">' + c.render(it) + '</td>'; }).join('') +
        '<td><div class="row-actions">' + mover +
          '<button type="button" class="icon-btn" data-editar="' + esc(it.id) + '" aria-label="Editar">' + I.edit() + '</button>' +
          '<button type="button" class="icon-btn icon-btn--danger" data-excluir="' + esc(it.id) + '" aria-label="Excluir">' + I.trash() + '</button>' +
        '</div></td></tr>';
    }).join('');

    main.innerHTML = cabecalho(esq.titulo, esq.descricao,
      '<button type="button" class="btn btn--green" data-novo>' + I.plus() + 'Adicionar ' + esc(esq.singular) + '</button>') +
      (itens.length
        ? '<div class="table-wrap"><table class="data"><thead><tr>' + esq.colunas.map(function (c) { return '<th class="' + (c.classe || '') + '">' + esc(c.rotulo) + '</th>'; }).join('') +
          '<th><span class="sr-only">Ações</span></th></tr></thead><tbody>' + linhas + '</tbody></table></div>'
        : '<div class="empty"><strong>Nada cadastrado</strong>Clique em "Adicionar" para começar.</div>');

    main.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-novo]'))) return abrirEditor(colecao);
      if ((b = e.target.closest('[data-editar]'))) return abrirEditor(colecao, b.getAttribute('data-editar'));
      if ((b = e.target.closest('[data-mover]'))) {
        tentar(function () { A.store.move(colecao, b.getAttribute('data-id'), Number(b.getAttribute('data-mover'))); });
        return render();
      }
      if ((b = e.target.closest('[data-excluir]'))) {
        var id = b.getAttribute('data-excluir');
        confirmar('Excluir ' + esq.singular + '?', 'Esta ação não pode ser desfeita.', 'Excluir').then(function (ok) {
          if (ok && tentar(function () { A.store.remove(colecao, id); }, 'Item excluído.')) render();
        });
      }
    };
  }

  function telaPainel() {
    var c = A.store.getDoc('config');
    var inst = A.store.getDoc('institucional');
    var n = A.store.list('noticias'), ev = A.store.list('eventos'), g = A.store.list('galeria'), d = A.store.list('diretoria');
    var futuros = ev.filter(function (e) { return e.data >= U.hojeISO(); }).length;
    var exemplos = n.concat(ev, g).filter(function (i) { return i.exemplo; }).length;
    var pend = [
      [!!c.email, 'E-mail oficial cadastrado'],
      [!!c.telefone, 'Telefone cadastrado'],
      [!!c.whatsapp, 'Confirmar o WhatsApp oficial (hoje usa o telefone divulgado)'],
      [!!c.endereco, 'Endereço cadastrado (ativa o mapa)'],
      [d.every(function (m) { return m.nome; }), 'Nomes da diretoria preenchidos'],
      [!inst.provisorio, 'Textos institucionais validados pela diretoria'],
      [exemplos === 0, 'Conteúdos de exemplo substituídos (' + exemplos + ' restantes)']
    ];
    main.innerHTML = cabecalho('Visão geral', 'Resumo do conteúdo do site e do que falta para a versão oficial.',
      '<a class="btn btn--ghost" href="../index.html" target="_blank" rel="noopener">' + I.external() + 'Ver site</a>') +
      '<div class="stats">' +
        '<a class="stat" href="#noticias"><span>Publicações</span><strong>' + n.length + '</strong></a>' +
        '<a class="stat" href="#eventos"><span>Eventos futuros</span><strong>' + futuros + '</strong></a>' +
        '<a class="stat" href="#galeria"><span>Fotos na galeria</span><strong>' + g.length + '</strong></a>' +
        '<a class="stat" href="#diretoria"><span>Membros da diretoria</span><strong>' + d.length + '</strong></a>' +
      '</div>' +
      '<div class="panel"><h2>Checklist para publicar a versão oficial</h2><ul class="checklist">' +
        pend.map(function (p) {
          return '<li><span class="dot ' + (p[0] ? 'ok' : 'pend') + '">' + (p[0] ? I.check() : '!') + '</span>' + esc(p[1]) + '</li>';
        }).join('') +
      '</ul></div>' +
      '<div class="panel"><h2>Atalhos</h2><div class="admin-actions">' +
        '<a class="btn btn--green btn--sm" href="#noticias" data-atalho="noticias">' + I.plus() + 'Nova publicação</a>' +
        '<a class="btn btn--ghost btn--sm" href="#eventos" data-atalho="eventos">' + I.plus() + 'Novo evento</a>' +
        '<a class="btn btn--ghost btn--sm" href="#galeria" data-atalho="galeria">' + I.plus() + 'Nova foto</a>' +
      '</div></div>';
    main.onclick = function (e) {
      var a = e.target.closest('[data-atalho]');
      if (a) { setTimeout(function () { abrirEditor(a.getAttribute('data-atalho')); }, 0); }
    };
  }

  /* Textos institucionais (listas usam uma linha por item) */
  function telaInstitucional() {
    var inst = A.store.getDoc('institucional');
    var valores = (inst.valores || []).map(function (v) { return v.titulo + ' | ' + v.texto; }).join('\n');
    var linha = (inst.linhaDoTempo || []).map(function (t) { return t.ano + ' | ' + t.titulo + ' | ' + t.texto; }).join('\n');
    main.innerHTML = cabecalho('Informações institucionais', 'Textos das páginas Início e Sobre a AMA.') +
      '<form class="panel form-section" id="form-inst" novalidate>' +
        '<label class="check"><input type="checkbox" name="provisorio"' + (inst.provisorio ? ' checked' : '') + '> <span>Exibir aviso de <strong>texto provisório</strong> (desmarque após validação da diretoria)</span></label>' +
        campoHTML({ k: 'apresentacao', rotulo: 'Apresentação (página inicial)', tipo: 'textarea', linhas: 3 }, inst.apresentacao) +
        campoHTML({ k: 'historia', rotulo: 'História', tipo: 'textarea', linhas: 6 }, inst.historia) +
        campoHTML({ k: 'linha', rotulo: 'Linha do tempo', tipo: 'textarea', linhas: 4, dica: 'Uma linha por marco, no formato: Ano | Título | Descrição' }, linha) +
        '<div class="form-2">' + campoHTML({ k: 'missao', rotulo: 'Missão', tipo: 'textarea', linhas: 4 }, inst.missao) +
        campoHTML({ k: 'visao', rotulo: 'Visão', tipo: 'textarea', linhas: 4 }, inst.visao) + '</div>' +
        campoHTML({ k: 'objetivos', rotulo: 'Objetivos', tipo: 'textarea', linhas: 4, dica: 'Um objetivo por linha.' }, (inst.objetivos || []).join('\n')) +
        campoHTML({ k: 'valores', rotulo: 'Valores', tipo: 'textarea', linhas: 6, dica: 'Um valor por linha, no formato: Título | Descrição' }, valores) +
        '<div><button type="submit" class="btn btn--green">' + I.check() + 'Salvar informações</button></div>' +
      '</form>';
    main.onclick = null;
    U.qs('#form-inst').onsubmit = function (e) {
      e.preventDefault();
      var f = e.target;
      var linhas = function (t) { return t.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); };
      tentar(function () {
        A.store.saveDoc('institucional', {
          provisorio: f.provisorio.checked,
          apresentacao: f.apresentacao.value.trim(),
          historia: f.historia.value.trim(),
          missao: f.missao.value.trim(),
          visao: f.visao.value.trim(),
          objetivos: linhas(f.objetivos.value),
          valores: linhas(f.valores.value).map(function (l) { var p = l.split('|'); return { titulo: p[0].trim(), texto: (p.slice(1).join('|') || '').trim() }; }),
          linhaDoTempo: linhas(f.linha.value).map(function (l) { var p = l.split('|'); return { ano: (p[0] || '').trim(), titulo: (p[1] || '').trim(), texto: (p.slice(2).join('|') || '').trim() }; })
        });
      }, 'Informações salvas.');
    };
  }

  function telaContato() {
    var c = A.store.getDoc('config');
    var campos = [
      { k: 'email', rotulo: 'E-mail oficial', tipo: 'email', meia: true },
      { k: 'telefone', rotulo: 'Telefone', tipo: 'tel', meia: true },
      { k: 'whatsapp', rotulo: 'WhatsApp oficial', tipo: 'tel', meia: true, dica: 'Somente números, com 55 + DDD. Ex.: 55DDNNNNNNNNN' },
      { k: 'whatsappProvisorio', rotulo: 'WhatsApp provisório', tipo: 'tel', meia: true, dica: 'Usado enquanto o oficial estiver vazio.' },
      { k: 'endereco', rotulo: 'Endereço da sede', tipo: 'text', dica: 'Ao preencher, o mapa aparece automaticamente na página de contato.' },
      { k: 'cidade', rotulo: 'Bairro / cidade', tipo: 'text', meia: true },
      { k: 'pix', rotulo: 'Chave Pix para doações', tipo: 'text', meia: true },
      { k: 'horario', rotulo: 'Horário de atendimento', tipo: 'text' },
      { k: 'instagram', rotulo: 'Instagram (link)', tipo: 'url', meia: true },
      { k: 'facebook', rotulo: 'Facebook (link)', tipo: 'url', meia: true },
      { k: 'modoProposta', rotulo: 'Exibir faixa "Proposta de site" no topo das páginas', tipo: 'checkbox' }
    ];
    main.innerHTML = cabecalho('Contato e configurações', 'Dados exibidos no rodapé, na página de contato e no botão de WhatsApp.') +
      '<form class="panel form-section" id="form-config" novalidate>' + formularioHTML(campos, c) +
      '<div><button type="submit" class="btn btn--green">' + I.check() + 'Salvar configurações</button></div></form>';
    main.onclick = null;
    U.qs('#form-config').onsubmit = function (e) {
      e.preventDefault();
      var r = lerFormulario(e.target, campos);
      tentar(function () { A.store.saveDoc('config', r.dados); }, 'Configurações salvas.');
    };
  }

  function telaBackup() {
    main.innerHTML = cabecalho('Backup e dados', 'Leve os dados para outro computador ou volte ao conteúdo de demonstração.') +
      '<div class="panel"><h2>Exportar</h2><p class="muted">Baixa um arquivo .json com todo o conteúdo do site. Use-o como cópia de segurança ou para migrar para o banco de dados.</p>' +
        '<button type="button" class="btn btn--green" id="bt-exportar">' + I.download() + 'Exportar dados</button></div>' +
      '<div class="panel"><h2>Importar</h2><p class="muted">Substitui o conteúdo atual pelo de um arquivo exportado anteriormente.</p>' +
        '<span class="btn btn--ghost file-btn">' + I.upload() + 'Escolher arquivo .json<input type="file" accept="application/json,.json" id="in-importar" aria-label="Importar arquivo de backup"></span></div>' +
      '<div class="panel"><h2>Restaurar demonstração</h2><p class="muted">Apaga as alterações feitas neste navegador e volta ao conteúdo de exemplo original.</p>' +
        '<button type="button" class="btn btn--danger" id="bt-reset">' + I.refresh() + 'Restaurar conteúdo de exemplo</button>' +
        '<p class="muted" style="margin-top:1rem;font-size:.88rem">Espaço usado neste navegador: ' + A.store.usageKB() + ' KB (limite aproximado: 5.000 KB).</p></div>';
    main.onclick = null;
    U.qs('#bt-exportar').onclick = function () {
      var blob = new Blob([A.store.exportJSON()], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ama-backup-' + U.hojeISO() + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      toast('Arquivo exportado.');
    };
    U.qs('#in-importar').onchange = function (e) {
      var f = e.target.files[0];
      if (!f) return;
      f.text().then(function (t) {
        confirmar('Importar backup?', 'O conteúdo atual será substituído pelo do arquivo "' + f.name + '".', 'Importar').then(function (ok) {
          if (ok) tentar(function () { A.store.importJSON(t); }, 'Dados importados.');
          e.target.value = '';
        });
      });
    };
    U.qs('#bt-reset').onclick = function () {
      confirmar('Restaurar demonstração?', 'Todas as alterações feitas neste navegador serão apagadas.', 'Restaurar').then(function (ok) {
        if (ok) { A.store.reset(); toast('Conteúdo de exemplo restaurado.'); render(); }
      });
    };
  }

  /* ---------------- Rotas ---------------- */
  var ROTAS = {
    painel: telaPainel,
    noticias: function () { telaColecao('noticias'); },
    eventos: function () { telaColecao('eventos'); },
    galeria: function () { telaColecao('galeria'); },
    diretoria: function () { telaColecao('diretoria'); },
    institucional: telaInstitucional,
    contato: telaContato,
    backup: telaBackup
  };

  function rotaAtual() { var r = location.hash.replace('#', ''); return ROTAS[r] ? r : 'painel'; }

  function render() {
    var r = rotaAtual();
    U.qsa('.admin-menu a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + r) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    ROTAS[r]();
  }

  window.addEventListener('hashchange', function () {
    render();
    U.qs('.admin-side').classList.remove('is-open');
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  });

  /* Menu lateral no celular */
  U.qs('#admin-menu-btn').addEventListener('click', function () { U.qs('.admin-side').classList.toggle('is-open'); });

  /* Outra aba alterou os dados: atualiza a tela (exceto com formulário aberto) */
  A.store.subscribe(function () { if (!drawer.open && !U.qs('#form-inst, #form-config')) render(); });

  render();
})();
