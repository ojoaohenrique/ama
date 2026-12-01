/* =========================================================
   seed.js · CONTEÚDO INICIAL
   ---------------------------------------------------------
   Dados REAIS: obtidos do Instagram oficial da AMA
   (@ama.matoalto): nome, fundação, cidade, contatos públicos,
   chave Pix e atividades divulgadas.
   Dados PROVISÓRIOS: missão, visão, valores, diretoria e itens
   com  exemplo: true  (aparecem com a etiqueta "Exemplo").
   Nenhum nome de diretor ou endereço foi inventado.
   ========================================================= */
window.AMA_SEED = (function () {
  'use strict';

  function dia(offset) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + dd;
  }

  return {
    versao: 4,

    config: {
      nomeCurto: 'AMA',
      nomeCompleto: 'Associação Unidos pelo Mato Alto – Capivara AMA',
      bairro: 'Mato Alto',
      cidade: 'Laguna – SC',
      cnpj: '63.320.522/0001-90',
      email: 'contatocapivaraama@gmail.com',
      telefone: '(48) 99900-5899',
      whatsapp: '5548999005899',                  // "Telefone e WhatsApp" oficial (Proposta Minha Sede, Minha Toca)
      whatsappProvisorio: '',
      pix: '63.320.522/0001-90',                  // chave Pix = CNPJ
      endereco: 'Rua Venezuela, 141 – Mato Alto, Laguna – SC, 88790-000',
      enderecoObs: 'Sede provisória',
      horario: '',
      instagram: 'https://www.instagram.com/ama.matoalto/',
      facebook: '',
      modoProposta: false
    },

    /* Fontes: "Quem Somos – Capivara AMA", Relatório Institucional 2025–2026,
       Proposta "Minha Sede, Minha Toca" (out/2026), Ata de Fundação e cartão CNPJ. */
    institucional: {
      provisorio: false,
      apresentacao:
        'A AMA nasceu como um movimento da própria comunidade, a partir da união de moradores que acreditam no potencial do bairro Mato Alto e na força transformadora da participação cidadã. ' +
        'Fundada oficialmente em 25 de agosto de 2025, a Associação Unidos pelo Mato Alto – Capivara AMA representa os moradores com garra, dignidade e coragem.',
      historia:
        'A AMA nasceu como um movimento orgânico da própria comunidade, a partir da união de moradores que acreditam no potencial do bairro Mato Alto e na força transformadora da participação cidadã.\n\n' +
        'Antes mesmo da fundação, os moradores já haviam realizado a primeira Festa da Capivara, em 3 de maio de 2025, em parceria com o SESC, com brinquedos infláveis, lanches e ações de saúde que atenderam cerca de 100 crianças, 50 adolescentes e muitos adultos.\n\n' +
        'Em 25 de agosto de 2025, esse sonho ganhou forma oficial com a fundação da Associação Unidos pelo Mato Alto – Capivara AMA, entidade sem fins lucrativos com diretoria eleita em assembleia, conselho fiscal e assembleia geral de associados.\n\n' +
        'Desde então, a AMA executa, com recursos próprios, doações, trabalho voluntário e parcerias, ações permanentes de capacitação, saúde, bem-estar animal, meio ambiente, cultura e solidariedade.\n\n' +
        '“Viemos para somar. Viemos para construir. Viemos para ficar.”',
      linhaDoTempo: [
        { ano: '03/05/2025', titulo: '1ª Festa da Capivara', texto: 'Em parceria com o SESC: cerca de 100 crianças e 50 adolescentes atendidos.' },
        { ano: '25/08/2025', titulo: 'Fundação da AMA', texto: 'Fundação oficial da Associação Unidos pelo Mato Alto – Capivara AMA.' },
        { ano: '18/10/2025', titulo: '2ª Festa da Capivara', texto: 'Com apoio da Polícia Militar, do Corpo de Bombeiros, da Guarda Municipal e do SESC.' },
        { ano: '14/12/2025', titulo: '1º Bazar AMA Reveste', texto: 'Bazar solidário com produtos a preços populares.' },
        { ano: '18/05/2026', titulo: '2º Bazar AMA Reveste', texto: 'Segunda edição do bazar solidário.' },
        { ano: 'Out/2026', titulo: 'Projeto Minha Sede, Minha Toca', texto: 'Proposta para construir a sede própria da AMA em terreno público no Loteamento Mato Alto.' }
      ],
      missao:
        'Representar os moradores com garra, dignidade e coragem, promovendo o desenvolvimento social, cultural, esportivo, urbano e ambiental do bairro Mato Alto.',
      visao:
        'Consolidar a sede da AMA como equipamento comunitário de referência no Loteamento Mato Alto, com ações gratuitas e gestão transparente.',
      objetivos: [
        'Oferecer formações gratuitas para geração de renda, com certificação',
        'Garantir atendimento social continuado às famílias',
        'Ampliar a horta comunitária e a segurança alimentar',
        'Manter as ações de bem-estar animal e de educação ambiental',
        'Promover cultura, lazer e atividade física para todas as idades'
      ],
      valores: [
        { titulo: 'Garra', texto: 'Quem AMA o bairro luta por ele.' },
        { titulo: 'Dignidade', texto: 'Representar cada morador com respeito e seriedade.' },
        { titulo: 'Coragem', texto: 'Fazer diferente, com fé no futuro da comunidade.' },
        { titulo: 'Participação', texto: 'Fazer com o povo: a comunidade no centro das decisões.' },
        { titulo: 'Propósito', texto: 'Cada ação pensada para melhorar a vida no Mato Alto.' },
        { titulo: 'Transparência', texto: 'Gestão aberta, com prestação de contas à comunidade.' }
      ]
    },

    /* Diretoria e Conselho Fiscal eleitos na Assembleia de Fundação (mandato de 2 anos). */
    diretoria: [
      { id: 'dir-1', cargo: 'Presidente', nome: 'Silvana Roberta dos Santos Sousa', descricao: '', foto: '' },
      { id: 'dir-2', cargo: 'Vice-presidente', nome: 'Leontina das Neves', descricao: '', foto: '' },
      { id: 'dir-3', cargo: '1ª Secretária', nome: 'Simone Farias de Souza', descricao: '', foto: '' },
      { id: 'dir-4', cargo: '2ª Secretária', nome: 'Isabela Farias de Souza', descricao: '', foto: '' },
      { id: 'dir-5', cargo: '1º Tesoureiro', nome: 'José Teixeira Fernandes', descricao: '', foto: '' },
      { id: 'dir-6', cargo: '2ª Tesoureira', nome: 'Ariana Kemper Martins Pereira', descricao: '', foto: '' },
      { id: 'dir-7', cargo: 'Conselho Fiscal', nome: 'Maria Angélica de Souza', descricao: 'Titular', foto: '' },
      { id: 'dir-8', cargo: 'Conselho Fiscal', nome: 'Izadora Laureano de Bem', descricao: 'Titular', foto: '' },
      { id: 'dir-9', cargo: 'Conselho Fiscal', nome: 'Pedro Ivori Marques da Silva', descricao: 'Titular', foto: '' },
      { id: 'dir-10', cargo: 'Conselho Fiscal', nome: 'Jaqueline Machado de Souza', descricao: 'Suplente', foto: '' },
      { id: 'dir-11', cargo: 'Conselho Fiscal', nome: 'Débora Scopel de Andrade', descricao: 'Suplente', foto: '' },
      { id: 'dir-12', cargo: 'Conselho Fiscal', nome: 'Laércio Valgas de Medeiros', descricao: 'Suplente', foto: '' }
    ],

    /* Projetos e resultados (Relatório Institucional e Proposta Minha Sede, Minha Toca) */
    projetos: [
      { nome: 'AMA Capacita', texto: 'Capacitação para geração de renda: 4 formações e 52 mulheres certificadas (massas, conservas, pães e confeitaria), com apoio do SENAR.', icone: 'sparkle' },
      { nome: 'Castração animal', texto: '188 animais castrados, incluindo 18 sem tutores, com a Secretaria do Bem-Estar Animal de Laguna.', icone: 'heart' },
      { nome: 'Pintando o Caminho', texto: 'Revitalização urbana com a comunidade em 60 residências, da entrada da COHAB à Rua Venezuela.', icone: 'home' },
      { nome: 'Festa da Capivara', texto: 'Lazer, lanches e ações de saúde, com SESC, PM, Bombeiros e Guarda Municipal.', icone: 'users' },
      { nome: 'Natal Solidário e Patrulha Natalina', texto: 'Mais de 300 brinquedos distribuídos às crianças.', icone: 'heart' },
      { nome: 'Horta Comunitária', texto: '“Mãos que Semeiam, Quem Planta Colhe”: segurança alimentar com apoio da EPAGRI e dos Guardiões da Horta.', icone: 'leaf' },
      { nome: 'Sabão do Mato', texto: '“Limpeza que Constrói”: sabão feito com óleo de cozinha reaproveitado.', icone: 'leaf' },
      { nome: 'AMA Recicla e Lata por Lajota', texto: 'Tampinhas e latinhas recicladas viram recursos para melhorias no bairro.', icone: 'refresh' },
      { nome: 'AMA Reveste – Bazar Solidário', texto: 'Produtos a preços populares e arrecadação para ações comunitárias.', icone: 'grid' },
      { nome: 'Posto de Portas Abertas', texto: 'Promoção da saúde em parceria com a Secretaria Municipal de Saúde.', icone: 'shield' },
      { nome: 'Levanta Vem', texto: '“O Primeiro Passo Muda Tudo”: atividade física e convivência entre gerações.', icone: 'users' },
      { nome: 'Mascote Capivara AMA', texto: 'Visitas a APAE, escolas e asilos levando acolhimento e alegria.', icone: 'heart' }
    ],

    /* tipo: 'noticia' | 'comunicado' | 'melhoria' */
    noticias: [
      {
        id: 'not-0', tipo: 'comunicado', destaque: true, exemplo: false, data: '2026-10-31',
        titulo: 'Minha Sede, Minha Toca: vamos construir a casa da Capivara AMA',
        resumo: 'A AMA apresentou o projeto para construir sua sede própria em terreno público no Loteamento Mato Alto. Saiba como ajudar.',
        conteudo:
          'Hoje a vida comunitária do Mato Alto depende de espaços cedidos e improvisados: escolas, igrejas, condomínios e calçadas. Isso limita os cursos, o atendimento às famílias e a guarda de materiais.\n\n' +
          'Com o projeto Minha Sede, Minha Toca, a AMA quer construir sua sede própria, com cozinha industrial e sala de aula para o AMA Capacita, sala de acolhimento, salão multiuso, horta, núcleo de reciclagem e, no futuro, o Parque da Capivara AMA.\n\n' +
          'A obra será feita em etapas, com projeto aprovado e responsável técnico. Você pode ajudar com doações pelo Pix (CNPJ 63.320.522/0001-90), materiais de construção, serviços ou trabalho voluntário.',
        imagem: 'assets/img/minha-toca.jpg'
      },
      {
        id: 'not-1', tipo: 'noticia', destaque: false, exemplo: false, data: '2026-11-18',
        titulo: 'Proposta de site institucional é apresentada à AMA',
        resumo: 'Desenvolvida em um projeto de extensão universitária, a proposta busca aproximar a associação dos moradores do Mato Alto.',
        conteudo:
          'Esta é a proposta de site institucional da Associação Unidos pelo Mato Alto – Capivara AMA, desenvolvida como projeto de extensão universitária do curso de Engenharia da Computação.\n\n' +
          'O objetivo é oferecer um canal oficial para divulgar comunicados, eventos, cursos, projetos e campanhas da associação, além de facilitar o contato dos moradores com a diretoria.',
        imagem: 'assets/img/galeria/assembleia.svg'
      },
      {
        id: 'not-7', tipo: 'melhoria', destaque: false, exemplo: false, data: '2026-10-15',
        titulo: 'AMA Capacita já certificou 52 mulheres do Mato Alto',
        resumo: 'Quatro formações concluídas: massas, conservas e geleias, pães e biscoitos, e confeitaria.',
        conteudo:
          'O AMA Capacita é o programa de capacitação comunitária da associação, voltado à geração de renda e à autonomia financeira.\n\n' +
          'Já foram concluídas quatro formações, com 52 mulheres certificadas: fabricação e congelamento de massas (12 alunas), conservas, geleias e chimias (14), pães e biscoitos (14) e confeitaria (12).\n\n' +
          'Apoio: SENAR e Condomínio Henrique Paes.',
        imagem: 'assets/img/galeria/horta.svg'
      },
      {
        id: 'not-2', tipo: 'noticia', destaque: false, exemplo: false, data: '2026-10-30',
        titulo: 'AMA Capacita oferece curso gratuito de jardinagem',
        resumo: 'Curso aberto a todos os interessados, nos dias 3 e 4 de novembro, na Igreja São Francisco, no Mato Alto.',
        conteudo:
          'O programa AMA Capacita realizou um curso gratuito de jardinagem nos dias 3 e 4 de novembro, na Igreja São Francisco, no Mato Alto, das 8h30 às 12h e das 13h às 17h.\n\n' +
          'Conteúdo: cuidados com plantas em geral, controle de pragas e doenças, plantio e adubação, manejo de poda e cuidados com plantas em vasos.',
        imagem: 'assets/img/galeria/igreja-sao-francisco.jpg'
      },
      {
        id: 'not-3', tipo: 'noticia', destaque: false, exemplo: false, data: '2026-10-31',
        titulo: 'Curso gratuito de processamento de carne de frango com o SENAR',
        resumo: 'Capacitação com certificação nos dias 5 e 6 de novembro, no salão da Igreja São Francisco.',
        conteudo:
          'Em parceria com o SENAR, o AMA Capacita ofereceu o curso gratuito de processamento de carne de frango, nos dias 5 e 6 de novembro, no salão da Igreja São Francisco.\n\n' +
          'AMA Capacita: capacitando hoje, por um amanhã melhor.',
        imagem: 'assets/img/galeria/igreja-sao-francisco.jpg'
      },
      {
        id: 'not-8', tipo: 'melhoria', destaque: false, exemplo: false, data: '2026-09-30',
        titulo: '188 animais castrados no Mato Alto',
        resumo: 'Parceria com a Secretaria do Bem-Estar Animal de Laguna, incluindo 18 animais sem tutores.',
        conteudo:
          'As ações de castração da AMA já atenderam 188 animais: 80 cadelas, 22 cães, 73 gatas e 13 gatos, incluindo 18 animais sem tutores.\n\n' +
          'O resultado é controle populacional, menos abandono, menos doenças e mais saúde pública para o bairro.',
        imagem: ''
      },
      {
        id: 'not-4', tipo: 'melhoria', destaque: false, exemplo: false, data: '2026-10-20',
        titulo: 'Sabão do Mato: limpeza que constrói',
        resumo: 'Sabão produzido com óleo reciclado pela comunidade, uma escolha sustentável que ajuda a associação.',
        conteudo:
          'O Sabão do Mato é uma iniciativa da AMA: produzido com óleo de cozinha reaproveitado, ele reduz a poluição, conscientiza a comunidade e gera recursos para os projetos do bairro.',
        imagem: 'assets/img/galeria/mutirao.svg'
      },
      {
        id: 'not-5', tipo: 'comunicado', destaque: false, exemplo: false, data: '2026-11-08',
        titulo: 'Agradecimento à Prefeitura de Laguna pela parceria',
        resumo: 'A AMA agradece à Prefeitura de Laguna pelo apoio às atividades realizadas na comunidade.',
        conteudo:
          'A Associação Unidos pelo Mato Alto agradece à Prefeitura de Laguna pela parceria nas ações realizadas com a comunidade.\n\n' +
          'Parcerias como essa tornam possível levar mais oportunidades aos moradores do Mato Alto.',
        imagem: ''
      }
    ],

    /* categoria: 'reuniao' | 'evento' | 'campanha' */
    eventos: [
      {
        id: 'eve-5', categoria: 'evento', exemplo: false, data: '2026-11-05', horaInicio: '', horaFim: '',
        titulo: 'AMA Capacita: curso de processamento de carne de frango (SENAR)', local: 'Salão da Igreja São Francisco',
        descricao: 'Curso gratuito com certificação, nos dias 5 e 6 de novembro.'
      },
      {
        id: 'eve-6', categoria: 'evento', exemplo: false, data: '2026-11-03', horaInicio: '08:30', horaFim: '17:00',
        titulo: 'AMA Capacita: curso de jardinagem', local: 'Igreja São Francisco, Mato Alto',
        descricao: 'Curso gratuito nos dias 3 e 4 de novembro, das 8h30 às 12h e das 13h às 17h.'
      }
    ],

    /* Imagens ilustrativas (SVG originais). Substituir por fotos reais pelo painel. */
    galeria: [
      { id: 'gal-r1', titulo: 'Igreja São Francisco, onde acontecem os cursos do AMA Capacita', categoria: 'Mato Alto', imagem: 'assets/img/galeria/igreja-sao-francisco.jpg', alt: 'Fachada da Igreja São Francisco, no Mato Alto, com paredes creme, telhado metálico e céu azul', exemplo: false },
      { id: 'gal-r2', titulo: 'Capivara e floreiras de pneus coloridos no Mato Alto', categoria: 'Mato Alto', imagem: 'assets/img/galeria/capivara-rua-mato-alto.jpg', alt: 'Estátua de capivara no gramado ao lado de uma rua do Mato Alto, com floreiras feitas de pneus pintados de amarelo e azul', exemplo: false },
      { id: 'gal-1', titulo: 'Festa comunitária', categoria: 'Eventos', imagem: 'assets/img/galeria/festa.svg', alt: 'Ilustração de festa com bandeirinhas e moradores', exemplo: true },
      { id: 'gal-2', titulo: 'AMA Capacita: cursos gratuitos', categoria: 'Capacitação', imagem: 'assets/img/galeria/horta.svg', alt: 'Ilustração de moradores cuidando de uma horta', exemplo: true },
      { id: 'gal-3', titulo: 'Bazar solidário', categoria: 'Campanhas', imagem: 'assets/img/galeria/campanha.svg', alt: 'Ilustração de caixas de doação sobre uma mesa', exemplo: true },
      { id: 'gal-4', titulo: 'Reunião com moradores', categoria: 'Reuniões', imagem: 'assets/img/galeria/reuniao.svg', alt: 'Ilustração de moradores sentados assistindo a uma apresentação', exemplo: true },
      { id: 'gal-5', titulo: 'Ação ambiental', categoria: 'Ações comunitárias', imagem: 'assets/img/galeria/mutirao.svg', alt: 'Ilustração de moradores varrendo e recolhendo lixo', exemplo: true },
      { id: 'gal-6', titulo: 'Atividade esportiva', categoria: 'Eventos', imagem: 'assets/img/galeria/esporte.svg', alt: 'Ilustração de jogo de futebol em quadra comunitária', exemplo: true },
      { id: 'gal-7', titulo: 'Convivência na praça', categoria: 'Eventos', imagem: 'assets/img/galeria/praca.svg', alt: 'Ilustração de moradores em uma praça com bancos e árvores', exemplo: true },
      { id: 'gal-8', titulo: 'Assembleia de moradores', categoria: 'Reuniões', imagem: 'assets/img/galeria/assembleia.svg', alt: 'Ilustração de assembleia com moradores reunidos', exemplo: true }
    ]
  };
})();
