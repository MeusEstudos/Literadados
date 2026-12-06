![Literadados: Os Pilares de Dados, uma jornada literária](public/og-image.png)

# Literadados: Os Pilares de Dados, uma jornada literária

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Livro interativo (PWA, funciona offline) que transforma o aprendizado técnico de **Engenharia, Ciência e Análise de Dados** em jornadas narrativas inspiradas em três clássicos da literatura.

**Acesse:** https://meusestudos.github.io/Literadados/

> **Aviso sobre os dados:** tudo o que você registra no app (progresso, desafios, anotações e preferências) fica salvo **somente no seu aparelho**, no banco **IndexedDB `literadados`** do navegador. Nada é enviado para servidores. Detalhes em [Onde ficam os dados cadastrados](#onde-ficam-os-dados-cadastrados).

> “A Engenharia constrói o submarino blindado para atravessar o desconhecido; a Ciência é a mente curiosa que mergulha em cada mistério para entender como ele funciona; e a Análise é o Pequeno Príncipe, onde o essencial é invisível aos olhos.”

## Sumário

1. [A trilogia](#a-trilogia)
2. [Funcionalidades](#funcionalidades)
3. [Onde ficam os dados cadastrados](#onde-ficam-os-dados-cadastrados)
4. [Tecnologia](#tecnologia)
5. [Rodando localmente](#rodando-localmente)
6. [Estrutura do projeto](#estrutura-do-projeto)
7. [Guia de manutenção](#guia-de-manutenção)
8. [Thumbnail, favicon e ícones](#thumbnail-favicon-e-ícones)
9. [Publicação (GitHub Pages)](#publicação-github-pages)
10. [Solução de problemas](#solução-de-problemas)
11. [Créditos e direitos](#créditos-e-direitos)
12. [Licença](#licença)

## A trilogia

| Livro | Clássico | Metáfora central | Capítulos |
|---|---|---|---|
| 1. Engenharia de Dados: *O Construtor* | Vinte Mil Léguas Submarinas (Jules Verne) | O Nautilus = infraestrutura e pipelines | Ingestão; ETL/ELT; Lake, Warehouse e Medallion; Orquestração e Qualidade; Streaming vs Batch |
| 2. Ciência de Dados: *O Explorador* | Alice no País das Maravilhas (Lewis Carroll) | A toca do coelho = curiosidade científica | EDA; Bayes; ML supervisionado; ML não supervisionado; Overfitting e validação cruzada |
| 3. Análise de Dados: *O Intérprete* | O Pequeno Príncipe (Antoine de Saint-Exupéry) | “O essencial é invisível aos olhos” | KPIs; Data Storytelling; Dashboards; Causa raiz; Decisão orientada a dados |

Cada livro tem **13 páginas**: capa, sumário, e para cada um dos 5 capítulos uma página de história e uma página de desafio, e por fim a página de encerramento.

Cada capítulo tem quatro camadas:

1. **A História**: texto literário que liga a obra ao conceito, com uma ilustração própria do capítulo.
2. **Ver Código**: código real (Python, SQL/dbt, PySpark, Airflow, Great Expectations, scikit-learn, statsmodels, DAX) com realce de sintaxe e botão de copiar.
3. **Exemplo de Sistema**: diagrama interativo de uma arquitetura de produção, com simulação do fluxo e estudo de caso.
4. **Desafio**: mini-jogo na página seguinte. São 10 mecânicas: ordenar tubulações, classificar, quiz, orçamento de latência, estimativa bayesiana, fronteira de decisão, K-Means com cotovelo, ajuste de complexidade contra o relógio, escolha de gráfico e limpeza de dashboard.

Há também **referências** por capítulo (incluindo os arquivos da pasta “Engenharia, ciência e análise de dados” do Google Drive) e **anotações** pessoais.

## Funcionalidades

- **Virada de página realista** em CSS 3D: a folha gira em torno da lombada acompanhando o dedo, com sombras dinâmicas e verso de papel. Também vira com os botões da barra inferior, com as setas do teclado ou tocando na orelha da página.
- **Diário de Bordo**: relatório de aprendizado com % de leitura, desafios vencidos, patente, conceitos dominados, metáforas aprendidas e próximos passos. Exporta em **Markdown (.md)**, **imagem PNG**, **PDF** (pela impressão do navegador) ou pelo compartilhamento nativo do celular.
- **Mobile-first**: controles na zona do polegar, gaveta inferior para as camadas, modos **Dia / Sépia / Noite**, ajuste do tamanho do texto, som de papel sintetizado e vibração, ambos desligáveis.
- **Telas largas**: no computador e no tablet deitado, o livro aparece aberto em duas páginas, com a capa e o progresso na página esquerda.
- **Instalável e offline**: depois da primeira visita, o app inteiro (livros, ilustrações, fontes e jogos) funciona sem internet.
- **Rodapé** em todas as telas principais com “© 2026 Desenvolvido por Marina Micas Jardim.” (link para o LinkedIn da autora) e, logo abaixo, o selo da licença CC BY-NC-SA 4.0, que leva ao texto da licença.

## Onde ficam os dados cadastrados

O Literadados **não tem servidor, conta nem login**. Tudo o que o leitor registra fica salvo **somente no aparelho e no navegador** em que o app é usado:

| O quê | Onde | Detalhe |
|---|---|---|
| Páginas lidas e última página de cada livro | IndexedDB `literadados`, tabela `progress` | uma linha por livro (`bookId`) |
| Desafios vencidos, melhor pontuação e tentativas | IndexedDB `literadados`, tabela `games` | uma linha por capítulo (`chapterId`) |
| Anotações dos capítulos | IndexedDB `literadados`, tabela `notes` | texto e data de cada anotação |
| Nome no Diário de Bordo, modo de leitura, tamanho do texto, som e vibração | IndexedDB `literadados`, tabela `settings` | registro com a chave `prefs` |
| Arquivos do app (livros, ilustrações, fontes) | Cache Storage do service worker | permite o uso offline |

O banco é criado pelo [Dexie](https://dexie.org/) (esquema em [`src/db.ts`](src/db.ts)). Consequências práticas:

- **Nada é enviado para a internet**: os dados não saem do aparelho.
- Os dados **não sincronizam** entre celular, computador ou navegadores diferentes.
- Limpar os dados do site no navegador, usar aba anônima ou desinstalar o app **apaga o progresso**. Em **Ajustes > Recomeçar a expedição** também é possível apagar tudo.
- Para guardar uma cópia, exporte o **Diário de Bordo** em Markdown, imagem ou PDF.
- Para inspecionar: DevTools do navegador > *Application* > *IndexedDB* > `literadados`.

O app explica isso em **Ajustes > Onde ficam seus dados** (componente [`DataInfo.tsx`](src/components/DataInfo.tsx)), com avisos em destaque na estante e avisos curtos nas anotações e no Diário de Bordo.

## Tecnologia

| Camada | Ferramenta |
|---|---|
| Interface | React 19 + TypeScript |
| Build | Vite 8 (`tsc -b && vite build`) |
| Estilo | Tailwind CSS v4 (plugin `@tailwindcss/vite`, tokens no bloco `@theme` de `src/index.css`) |
| PWA | `vite-plugin-pwa` (Workbox, `generateSW`, atualização automática) |
| Dados locais | Dexie 4 + `dexie-react-hooks` (IndexedDB) |
| Realce de código | `highlight.js` (núcleo + linguagens usadas, com uma definição própria de DAX) |
| Fontes | `@fontsource` (Playfair Display, Lora, JetBrains Mono), empacotadas para uso offline |
| Ícones e ilustrações | SVG próprios ([`Icon.tsx`](src/components/Icon.tsx), [`Ornaments.tsx`](src/components/Ornaments.tsx), [`ChapterArt.tsx`](src/components/ChapterArt.tsx)); a interface não usa emojis, para ter o mesmo visual em qualquer aparelho |
| Som e vibração | Web Audio API (ruído filtrado, sem arquivos de áudio) e `navigator.vibrate` |
| Lint | `oxlint` |

Não há roteador externo nem biblioteca de estado: as rotas são por hash ([`src/lib/router.ts`](src/lib/router.ts)) e o estado persistente vem do IndexedDB.

## Rodando localmente

Requisitos: Node.js 20 ou mais recente.

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # verifica os tipos e gera o build de produção em dist/
npm run preview   # serve o build (com service worker) em http://localhost:4173
npm run lint      # verificação estática com oxlint
```

O service worker só é registrado no build (`npm run build` + `npm run preview`). Para testar o modo offline, abra o preview, espere o aviso “Pronto para ler offline!”, e desligue a rede no DevTools.

Para publicar numa subpasta, defina `BASE_PATH` no build, por exemplo `BASE_PATH=/Literadados/ npm run build`.

### Rotas

| Rota | Tela |
|---|---|
| `#/` | Estante (os três livros) |
| `#/livro/<id>/<página>` | Leitor; `<id>` é `engenharia`, `ciencia` ou `analise`, e `<página>` vai de 0 (capa) a 12 (fim) |
| `#/diario` | Diário de Bordo |
| `#/ajustes` | Ajustes |

## Estrutura do projeto

```
.github/workflows/deploy.yml   build e publicação no GitHub Pages a cada push na main
docs/referencia-visual.png     imagem de referência do design
LICENSE.md                     licença CC BY-NC-SA 4.0 (texto completo)
index.html                     título, descrição, favicon e tags de compartilhamento (og/twitter)
vite.config.ts                 base path, manifesto do PWA e regras de cache do Workbox
public/                        favicon, ícones do PWA e thumbnail (og-image.png/.jpg)
scripts/imagens/               modelos HTML e script que geram ícones e thumbnail
src/
  main.tsx                     ponto de entrada: fontes, CSS e registro do service worker
  App.tsx                      escolhe a tela pela rota, aplica o tema, aviso de offline
  types.ts                     tipos de livro, capítulo, camadas e mini-jogos
  db.ts                        banco IndexedDB (Dexie) e funções de gravação
  index.css                    tokens do design, temas Dia/Sépia/Noite, papel, couro, impressão
  assets/art/                  recortes da imagem de referência (capas e páginas de abertura)
  data/
    books.ts                   ordem dos livros e montagem das 13 páginas de cada um
    engenharia.ts              Livro 1 (5 capítulos)
    ciencia.ts                 Livro 2 (5 capítulos)
    analise.ts                 Livro 3 (5 capítulos)
    references.ts              referências reutilizáveis (Drive e externas)
  components/
    Shelf.tsx                  estante com os três livros e o aviso de dados
    Reader.tsx                 leitor: topo, livro aberto, gaveta de camadas e barra do polegar
    PageFlip.tsx               virada de página 3D
    Pages.tsx                  capa, sumário, história, desafio e fim
    ChapterArt.tsx             15 ilustrações SVG, uma por capítulo
    CodeBlock.tsx              camada "Ver Código"
    SystemDiagram.tsx          camada "Exemplo de Sistema"
    References.tsx, Notes.tsx  referências e anotações
    Diary.tsx, Settings.tsx    Diário de Bordo e Ajustes
    DataInfo.tsx               explicação de onde ficam os dados
    BottomSheet.tsx, BottomNav.tsx, Footer.tsx
    Icon.tsx, Ornaments.tsx    ícones, faixas, florões e cantoneiras
  games/
    index.tsx                  GameRenderer: escolhe o jogo pelo campo "type"
    common.tsx                 cabeçalho, faixa de resultado e tipos comuns
    *Game.tsx                  os 10 mini-jogos
  lib/
    router.ts                  rotas por hash
    hooks.ts                   leitura reativa do IndexedDB
    feedback.ts                som de papel e vibração
    report.ts                  monta o Diário de Bordo e exporta em .md e .png
    math.ts                    números aleatórios com semente, K-Means, ajuste polinomial
```

## Guia de manutenção

### Editar o texto de um capítulo

Todo o conteúdo fica em `src/data/<livro>.ts`, no array `chapters`. Cada capítulo segue a interface `Chapter` de [`src/types.ts`](src/types.ts):

| Campo | Para que serve |
|---|---|
| `id` | identificador fixo (`eng-1`…`eng-5`, `cie-1`…, `ana-1`…). **Não mude** depois de publicado: é a chave do progresso e das anotações salvas |
| `number`, `title`, `topic` | número, título literário e tema técnico |
| `metaphor` | a metáfora em uma linha (aparece no Diário de Bordo) |
| `epigraph` | citação de abertura (`text` e `source`) |
| `story` | parágrafos da história (a primeira letra vira capitular) |
| `keyIdea`, `concepts` | ideia-chave e conceitos (usados no Diário de Bordo) |
| `code` | camada "Ver Código": `language` (`python`, `sql`, `yaml`, `bash` ou `dax`), `filename`, `label`, `source`, `explanation` |
| `system` | camada "Exemplo de Sistema": `title`, `context`, `nodes` (com `x`/`y` em % de 0 a 100), `edges` (pares de ids), `caseStudy` |
| `game` | configuração do mini-jogo (veja abaixo) |
| `references` | lista de referências; use as entradas prontas de `drive` e `ext` em `src/data/references.ts` |

Dicas: o código fica dentro de uma template string (crase), então escape crases e `${` se aparecerem no código. Para quebrar palavras longas em rótulos estreitos, use o hífen suave `­` (ex.: `'Semi­estruturado'`).

### Adicionar um capítulo

1. Acrescente o objeto no array `chapters` do livro, com um `id` novo (ex.: `eng-6`).
2. Crie a ilustração em `ChapterArt.tsx` e registre no mapa `ART` (veja abaixo). Sem ilustração, a página usa a imagem do livro.
3. As páginas são montadas sozinhas por `buildPages` em `src/data/books.ts` (história + desafio por capítulo). O total de páginas, o sumário, o progresso e o Diário de Bordo se ajustam automaticamente.

### Configurar ou criar um mini-jogo

O campo `game` de cada capítulo escolhe a mecânica pelo `type`:

| `type` | Componente | Campos principais |
|---|---|---|
| `sequence` | `SequenceGame.tsx` | `steps` (ordem correta), `decoys` (peças falsas) |
| `sort` | `SortGame.tsx` | `buckets` (`id`, `label`), `items` (`label`, `bucket`, `why`) |
| `quiz` | `QuizGame.tsx` | `questions` (`q`, `options`, `answer` = índice, `why`) |
| `budget` | `BudgetGame.tsx` | `slaMs`, `stages` com `options` (`label`, `ms`, `durable`, `note`) |
| `bayes` | `BayesGame.tsx` | `scenario`, `prior`, `sensitivity`, `falsePositive` |
| `separator` | `SeparatorGame.tsx` | `target` (acurácia mínima) |
| `kmeans` | `KMeansGame.tsx` | `trueK` (número certo de grupos, até 3) |
| `overfit` | `OverfitGame.tsx` | `seconds` (tempo do relógio) |
| `chartpick` | `ChartPickGame.tsx` | `questions` com `options`/`answer` do tipo `ChartKind` |
| `declutter` | `DeclutterGame.tsx` | `question`, `items` (`id`, `label`, `clutter`, `why`) |

Todos têm também `title`, `prompt` e `success` (mensagem de vitória).

Para criar uma mecânica nova:

1. Declare a interface em `src/types.ts` e inclua-a na união `GameConfig`.
2. Crie `src/games/NovoGame.tsx` recebendo `GameProps<Cfg>` de `common.tsx`. Chame `onFinish(pontuação, venceu)` ao terminar: é isso que grava a tentativa no IndexedDB.
3. Adicione o `case` no `switch` de `src/games/index.tsx`.

### Ilustrações dos capítulos

Ficam em [`src/components/ChapterArt.tsx`](src/components/ChapterArt.tsx), desenhadas em SVG (`viewBox="0 0 400 200"`) no traço da referência: contorno marrom-escuro `#3a2412`, cores chapadas e brilhos. Há três cenários prontos (`Ocean`, `Forest`, `Sky`). Para uma ilustração nova, crie a função e registre-a no mapa `ART` com o `id` do capítulo. As capas e as páginas de abertura usam os recortes em `src/assets/art/*.webp`.

### Ícones da interface

A interface usa ícones SVG de traço em [`src/components/Icon.tsx`](src/components/Icon.tsx), e não emojis. Use `<Icon name="livro" size={18} />`. Para um ícone novo, acrescente o nome e o desenho (grade 24×24, traço `currentColor`) no objeto de caminhos do arquivo.

### Cores, fontes e temas

- Tokens (cores, fontes) no bloco `@theme` de [`src/index.css`](src/index.css); viram classes do Tailwind (ex.: `bg-parchment-100`, `text-leather-700`).
- Cores de cada livro em `theme` dentro de `src/data/<livro>.ts` (`primary`, `deep`, `accent`, `glow`, `ribbon`).
- Modos Dia, Sépia e Noite: variáveis `--page-*` nos seletores `[data-theme=…]` de `index.css`.
- Superfícies prontas: `.paper` (pergaminho), `.leather` (couro), `.gold-rule` (filete dourado), `.card`, `.btn`, `.chip`.

### Banco de dados (IndexedDB)

O esquema está em [`src/db.ts`](src/db.ts) (`db.version(1).stores({...})`). Para adicionar uma tabela ou índice, **não altere a versão 1**: crie `db.version(2).stores({...})` com o esquema completo (e um `.upgrade()` se precisar migrar dados). Assim quem já usa o app não perde o progresso.

### PWA e cache offline

- Manifesto (nome, cores, ícones) e regras do Workbox em [`vite.config.ts`](vite.config.ts).
- Todo arquivo com extensão listada em `globPatterns` entra no cache. Se adicionar outro tipo de arquivo (ex.: `.mp3`), inclua a extensão ali.
- A atualização é automática: depois de um novo deploy, o app troca de versão na próxima abertura.

### Textos e rodapé

- O rodapé (autoria e selo da licença, desenhado em SVG para funcionar offline) está em [`src/components/Footer.tsx`](src/components/Footer.tsx) e aparece na estante, no Diário de Bordo, nos Ajustes, no menu do leitor, na capa e na página final de cada livro.
- Título, descrição e textos de compartilhamento ficam em `index.html` (tags `og:` e `twitter:`) e o nome do app instalado em `vite.config.ts`.

### Verificação antes de publicar

```bash
npm run lint && npm run build && npm run preview
```

Confira no preview: estante, leitura com virada de página, um desafio, Diário de Bordo (exportações), Ajustes, o modo offline e as larguras de 320 px (celular pequeno), celular deitado e computador.

## Thumbnail, favicon e ícones

| Arquivo | Uso |
|---|---|
| `public/og-image.jpg` (1200×630, cerca de 150 KB) | imagem de compartilhamento (WhatsApp, LinkedIn, redes), nas tags `og:image` e `twitter:image` do `index.html`, com endereço absoluto |
| `public/og-image.png` (1200×630) | imagem do topo deste README e screenshot do manifesto |
| `public/favicon.svg`, `favicon.ico`, `favicon-32.png` | ícone da aba do navegador |
| `public/apple-touch-icon.png` | ícone ao adicionar à tela inicial no iPhone |
| `public/pwa-192.png`, `pwa-512.png`, `pwa-maskable-512.png` | ícones do app instalado (Android e computador) |

Para regenerar depois de mudar o design, edite os modelos em `scripts/imagens/` (`og.html`, `icon.html`, `mask.html`) e rode:

```bash
npm i -D playwright && npx playwright install chromium   # apenas na primeira vez
node scripts/imagens/gerar.mjs
```

O WhatsApp exige imagem leve (abaixo de cerca de 300 KB) e endereço absoluto com `https`. Se o domínio mudar, atualize `og:url`, `og:image`, `og:image:secure_url`, `twitter:image` e `canonical` no `index.html`.

## Publicação (GitHub Pages)

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) roda a cada push na `main`: instala as dependências, gera o build com `BASE_PATH=/Literadados/` e publica `dist/` no GitHub Pages. Na primeira vez é preciso ativar **Settings > Pages > Source: GitHub Actions** no repositório. O andamento aparece na aba **Actions**.

Se o repositório for renomeado, ajuste o `BASE_PATH` no workflow e os endereços absolutos do `index.html`.

## Solução de problemas

| Sintoma | Causa provável e solução |
|---|---|
| A prévia não aparece ao compartilhar no WhatsApp | O WhatsApp guarda a prévia em cache. Compartilhe o link com um parâmetro novo, como `https://meusestudos.github.io/Literadados/?v=3`, e confira a imagem em ferramentas como o depurador de compartilhamento do Facebook |
| Depois do deploy, o app continua na versão antiga | O service worker atualiza na próxima abertura. Feche todas as abas do app e abra de novo, ou em DevTools > Application > Service Workers clique em *Update* |
| Página em branco no GitHub Pages | `BASE_PATH` diferente do nome do repositório. Confira o workflow |
| Progresso sumiu | Os dados do site foram limpos, o navegador é outro ou a aba é anônima. Os dados ficam só no aparelho |
| Som ou vibração não funcionam | Desligados em Ajustes, ou o navegador não oferece o recurso (o iPhone não vibra por páginas web) |
| Erro de tipos no build | Rode `npx tsc -b` para ver o arquivo e a linha |

## Créditos e direitos

- Design inspirado na imagem de referência em [`docs/referencia-visual.png`](docs/referencia-visual.png).
- Obras literárias em domínio público ou citadas como inspiração: *Vinte Mil Léguas Submarinas* (Jules Verne, 1870), *Alice no País das Maravilhas* (Lewis Carroll, 1865) e *O Pequeno Príncipe* (Antoine de Saint-Exupéry, 1943).

## Licença

Copyright © 2026 Marina Micas Jardim | marinamicas

Este projeto está licenciado sob a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0).

- **Compartilhar e adaptar:** você pode copiar, redistribuir e criar modificações a partir deste código.
- **Dar os devidos créditos:** atribua a autoria a Marina Micas Jardim | marinamicas, indique se houve alterações e inclua um link para https://github.com/MeusEstudos/Literadados.
- **Uso não comercial:** não é permitido usar este material ou suas modificações para fins comerciais.
- **Compartilha igual:** modificações devem ser distribuídas sob esta mesma licença.

Consulte o arquivo [LICENSE](./LICENSE.md) ou o [texto oficial da licença](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode). No `package.json`, o campo `license` usa o identificador SPDX `CC-BY-NC-SA-4.0`. As bibliotecas de terceiros usadas pelo projeto mantêm suas próprias licenças.

© 2026 Desenvolvido por [Marina Micas Jardim](https://www.linkedin.com/in/marinamicas/).
