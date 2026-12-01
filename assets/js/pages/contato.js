/* Página de contato
   Importante: nesta versão NÃO existe servidor para receber mensagens.
   O formulário valida os dados e deixa claro que o envio automático
   ainda não está ativo, oferecendo enviar pelo WhatsApp ou copiar o texto.
   Para ativar o envio, implemente AMA.contato.enviar() (ver README). */
(function () {
  'use strict';
  var A = window.AMA, U = A.utils, esc = U.esc, I = U.icons;

  var form = U.qs('#form-contato');
  var resultado = U.qs('#resultado-contato');

  var regras = {
    nome: function (v) { return v.trim().length >= 3 || 'Informe seu nome (mínimo de 3 letras).'; },
    contato: function (v) {
      v = v.trim();
      var email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      var tel = v.replace(/\D/g, '').length >= 10;
      return email || tel || 'Informe um e-mail válido ou um telefone com DDD.';
    },
    assunto: function (v) { return !!v || 'Escolha um assunto.'; },
    mensagem: function (v) { return v.trim().length >= 10 || 'Escreva uma mensagem com pelo menos 10 caracteres.'; },
    consentimento: function (_, el) { return el.checked || 'É preciso concordar para continuar.'; }
  };

  function validarCampo(el) {
    var regra = regras[el.name];
    if (!regra) return true;
    var r = regra(el.value, el);
    var field = el.closest('.field') || el.closest('.check');
    var erro = U.qs('#erro-' + el.name);
    var ok = r === true;
    if (field) field.classList.toggle('has-error', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    if (erro) erro.textContent = ok ? '' : r;
    return ok;
  }

  U.qsa('input, select, textarea', form).forEach(function (el) {
    el.addEventListener('blur', function () { if (el.value || el.type === 'checkbox') validarCampo(el); });
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') validarCampo(el); });
  });

  function montarTexto(d) {
    return 'Olá, AMA! Mensagem enviada pelo site.\n\n' +
      'Nome: ' + d.nome + '\nContato: ' + d.contato + '\nAssunto: ' + d.assunto + '\n\n' + d.mensagem;
  }

  /* Ponto de integração futura com servidor/banco de dados */
  A.contato = {
    enviar: null // ex.: function (dados) { return fetch('/api/contato', { method: 'POST', body: JSON.stringify(dados) }); }
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var campos = U.qsa('input, select, textarea', form);
    var invalidos = campos.filter(function (el) { return !validarCampo(el); });
    if (invalidos.length) { invalidos[0].focus(); return; }

    var dados = {
      nome: form.nome.value.trim(), contato: form.contato.value.trim(),
      assunto: form.assunto.value, mensagem: form.mensagem.value.trim()
    };
    var texto = montarTexto(dados);
    var w = U.whatsappNumero();

    resultado.hidden = false;
    resultado.innerHTML =
      '<h3>' + I.checkCircle() + ' Mensagem pronta!</h3>' +
      '<p style="margin:0">O envio automático pelo site <strong>ainda não está ativo</strong>: ele será ligado quando a AMA definir o canal oficial de atendimento. ' +
      'Por enquanto, você pode enviar esta mensagem pelo WhatsApp ou copiá-la.</p>' +
      (w.provisorio ? '<p class="prov-note" style="margin-top:.8rem"><span>⚠</span><span><strong>Atenção:</strong> o WhatsApp usa o telefone divulgado pela AMA, (48) 99122-0546, ainda a confirmar como canal oficial de atendimento.</span></p>' : '') +
      '<div class="actions">' +
        '<a class="btn btn--green" href="' + esc(U.whatsappLink(texto)) + '" target="_blank" rel="noopener">' + I.whatsapp() + 'Enviar pelo WhatsApp</a>' +
        '<button type="button" class="btn btn--ghost" id="copiar-msg">' + I.copy() + 'Copiar mensagem</button>' +
      '</div>';
    resultado.setAttribute('tabindex', '-1');
    resultado.focus();

    U.qs('#copiar-msg').addEventListener('click', function () {
      var feito = function () { A.layout.toast('Mensagem copiada.'); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(feito, function () { copiarFallback(texto); feito(); });
      } else { copiarFallback(texto); feito(); }
    });
  });

  function copiarFallback(t) {
    var ta = document.createElement('textarea');
    ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignora */ }
    ta.remove();
  }

  /* Assunto pré-selecionado (contato.html?assunto=sede) */
  if (new URLSearchParams(location.search).get('assunto') === 'sede') {
    var sel = form.assunto;
    for (var i = 0; i < sel.options.length; i++) if (/sede/i.test(sel.options[i].value)) sel.selectedIndex = i;
    form.mensagem.placeholder = 'Conte como você gostaria de ajudar: doação de materiais, serviços, voluntariado...';
  }

  /* Mapa: só aparece quando o endereço oficial for cadastrado no painel */
  function renderMapa() {
    var box = U.qs('#mapa');
    var end = (U.config().endereco || '').trim();
    if (end) {
      box.innerHTML = '<iframe title="Mapa com a localização da AMA" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' +
        encodeURIComponent(end) + '&output=embed"></iframe>';
    } else {
      box.innerHTML = '<div><span class="icon-badge">' + I.pin() + '</span><h3 style="font-size:1.2rem;margin-bottom:.4rem">Localização a ser informada</h3>' +
        '<p class="muted" style="margin:0;max-width:36ch">O mapa aparecerá aqui automaticamente quando a diretoria cadastrar o endereço oficial no painel administrativo.</p></div>';
    }
  }
  renderMapa();
  A.store.subscribe(renderMapa);
})();
