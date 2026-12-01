# Site institucional da AMA (Associação Unidos pelo Mato Alto, Laguna/SC)

Esta é uma proposta de site desenvolvida em um projeto de extensão universitária do curso de Engenharia da Computação.

> **Fontes oficiais:** Instagram [@ama.matoalto](https://www.instagram.com/ama.matoalto/), cartão CNPJ, Ata de Fundação, documento "Quem Somos", Relatório Institucional 2025–2026 e a Proposta "Minha Sede, Minha Toca" (out/2026).
>
> O que entrou a partir dessas fontes:
> - **Identificação:** nome, CNPJ/Pix, endereço da sede provisória (Rua Venezuela, 141), WhatsApp (48) 99900-5899 e e-mail.
> - **Pessoas:** diretoria e conselho fiscal eleitos na ata.
> - **Conteúdo:** história, projetos com resultados e a campanha da sede.
>
> **Dados pessoais não publicados:** CPF, RG e conta bancária, que aparecem nos documentos.
>
> **Imagens:** a galeria ainda usa ilustrações. Envie fotos reais pelo painel.

## Como executar

**Opção 1: abrir o arquivo**
Dê dois cliques em `index.html`. O site funciona direto no navegador, sem instalar nada.

**Opção 2: servidor local (recomendado para a apresentação)**
Abra um terminal dentro desta pasta e rode:

```bash
python -m http.server 8000
```

Depois acesse http://localhost:8000. Se preferir Node: `npx serve`.

**Painel administrativo:** `admin/index.html`. Também há um link para ele no rodapé, em "Área administrativa".

> As fontes vêm do Google Fonts. Sem internet, o site usa as fontes do sistema e continua funcionando.

## Estrutura

```
index.html, sobre.html, noticias.html, eventos.html, galeria.html, contato.html
admin/index.html               painel administrativo (protótipo)
assets/css/                    base (tokens) · components · pages · admin
assets/js/data/seed.js         conteúdo inicial provisório
assets/js/core/store.js        camada de dados (único ponto a trocar pela API)
assets/js/core/utils.js        datas, ícones, WhatsApp
assets/js/core/layout.js       menu, animações, dados de contato
assets/js/core/components.js   cartões, eventos, galeria, modal, lightbox
assets/js/pages/*.js           lógica de cada página
assets/js/admin/admin.js       painel gerado a partir de esquemas de dados
assets/img/                    logo e ilustrações SVG originais
```

## Como atualizar o conteúdo

- **Pelo painel (`admin/`):** permite publicar notícias e comunicados, cadastrar eventos, enviar fotos, editar a diretoria, os textos institucionais e os dados de contato, além de exportar e importar backups.
  - Nesta versão os dados ficam salvos **apenas no navegador em que foram editados** (localStorage).
  - Para levar o conteúdo a outro computador, use **Backup e dados → Exportar** e depois **Importar**.
- **Pelo código:** edite `assets/js/data/seed.js`.

Quando a diretoria fornecer os dados oficiais, preencha-os em **Contato e configurações**:
- com o **endereço** cadastrado, o mapa aparece sozinho na página de contato;
- com o **WhatsApp oficial** cadastrado, o link provisório deixa de ser usado.

## O que é real e o que é protótipo

| Recurso | Situação |
|---|---|
| Navegação, filtros, busca, calendário, galeria | Funcionam |
| Painel (criar, editar, excluir, reordenar, backup) | Funciona, com dados salvos no navegador |
| Formulário de contato | Valida os dados e **avisa que o envio automático ainda não está ativo**. Oferece enviar pelo WhatsApp ou copiar a mensagem |
| WhatsApp | Número oficial (48) 99900-5899 |
| Pix | Botão "Copiar chave Pix" (CNPJ) |
| Campanha Minha Sede, Minha Toca | Card na página inicial (`#minha-toca`): etapas da obra, metas e formas de ajudar (Pix, materiais, voluntariado, compartilhar) |
| Projetos | Os 12 projetos são editados em `assets/js/data/seed.js` (chave `projetos`); ainda não aparecem no painel |
| Login no painel | **Ainda não existe.** Não publique o painel em produção sem autenticação |

## Integração futura com banco de dados

Todo o site acessa os dados somente por meio de `AMA.store` (`list`, `get`, `save`, `remove`, `getDoc`, `saveDoc`). Para usar um banco de dados, basta trocar a implementação desse arquivo por chamadas a uma API REST:

| Método | Rota | Uso |
|---|---|---|
| GET | `/api/noticias`, `/api/eventos`, `/api/galeria`, `/api/diretoria` | listar |
| POST / PUT / DELETE | `/api/{colecao}/{id}` | criar, editar, excluir (somente com login) |
| GET / PUT | `/api/config`, `/api/institucional` | dados institucionais |
| POST | `/api/contato` | receber as mensagens do formulário (`AMA.contato.enviar` em `contato.js`) |
| POST | `/api/upload` | enviar fotos para um armazenamento de arquivos |

Sugestões de tecnologia:
- **Mais simples:** Supabase ou Firebase, que já oferecem banco, login e armazenamento de fotos.
- **Mais didática:** Node.js com Express e PostgreSQL ou SQLite.

O arquivo exportado pelo painel (`.json`) já está no formato das coleções e pode ser usado para popular o banco.

## Hospedagem

O site é estático, então pode ser publicado gratuitamente no GitHub Pages, Netlify ou Vercel: basta enviar esta pasta.

Ao definir o domínio, faça estes ajustes:
- adicione `<link rel="canonical">` às páginas;
- crie o `sitemap.xml`;
- troque `og:image` por uma URL absoluta.

## Recursos incluídos

- **Responsividade:** layout para celular, tablet e computador.
- **Acessibilidade:** link "pular para o conteúdo", foco visível, rótulos ARIA, navegação por teclado no menu, no calendário e na galeria (setas e Esc), textos alternativos, contraste adequado e respeito a `prefers-reduced-motion`.
- **SEO básico:** títulos e descrições por página, Open Graph, HTML semântico e dados estruturados (`Organization`).
- **Desempenho:** sem frameworks, imagens em SVG leves, carregamento preguiçoso e scripts com `defer`.
