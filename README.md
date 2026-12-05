# 📚 Literadados — Os Pilares de Dados: Uma Jornada Literária

Livro interativo que transforma o aprendizado técnico de **Engenharia, Ciência e Análise de Dados** em jornadas narrativas inspiradas nos grandes clássicos da literatura mundial.

![Thumbnail do Literadados](public/og-image.png)

> 🔒 **Aviso sobre os dados:** tudo o que você registra no app (progresso, desafios, anotações e preferências) fica salvo **somente no seu aparelho**, no banco **IndexedDB `literadados`** do navegador. Nada é enviado para servidores. Veja os detalhes em [Onde ficam os dados cadastrados](#onde-ficam-os-dados-cadastrados).

> “A Engenharia constrói o submarino blindado para atravessar o desconhecido; a Ciência é a mente curiosa que mergulha em cada mistério para entender como ele funciona; e a Análise é o Pequeno Príncipe, onde o essencial é invisível aos olhos.”

## A trilogia

| Livro | Clássico | Metáfora central | Capítulos |
|---|---|---|---|
| 1 · Engenharia de Dados — *O Construtor* | Vinte Mil Léguas Submarinas | O Nautilus = infraestrutura e pipelines | Ingestão · ETL/ELT · Lake, Warehouse e Medallion · Orquestração e Qualidade · Streaming vs Batch |
| 2 · Ciência de Dados — *O Explorador* | Alice no País das Maravilhas | A toca do coelho = curiosidade científica | EDA · Bayes · ML supervisionado · ML não supervisionado · Overfitting e validação cruzada |
| 3 · Análise de Dados — *O Intérprete* | O Pequeno Príncipe | “O essencial é invisível aos olhos” | KPIs · Data Storytelling · Dashboards · Causa raiz · Decisão orientada a dados |

Cada capítulo tem quatro camadas:

1. **A História** — texto literário que liga a obra ao conceito.
2. **Por Trás do Código** — código real (Python, SQL/dbt, PySpark, Airflow, Great Expectations, scikit-learn, statsmodels, DAX) com destaque de sintaxe e botão de copiar.
3. **Exemplo de Sistema** — diagrama interativo de uma arquitetura de produção, com simulação do fluxo e estudo de caso.
4. **Desafio** — mini-jogo na página seguinte (10 mecânicas: ordenar tubulações, classificar, quiz, orçamento de latência, estimativa bayesiana, fronteira de decisão, K-Means com cotovelo, ajuste de complexidade contra o relógio, escolha de gráfico e limpeza de dashboard).

Mais: **referências** por capítulo (incluindo os arquivos da pasta “Engenharia, ciência e análise de dados” do Google Drive), **anotações**, e o **Diário de Bordo**, um relatório de aprendizado com % de leitura, desafios vencidos, conceitos dominados, metáforas aprendidas e próximos passos, exportável em **Markdown, imagem PNG, PDF (impressão)** ou compartilhável.

## Onde ficam os dados cadastrados

O Literadados **não tem servidor, conta nem login**. Tudo o que o leitor registra fica salvo **somente no aparelho e no navegador** em que o app é usado:

| O quê | Onde | Detalhe |
|---|---|---|
| Páginas lidas e última página de cada livro | IndexedDB `literadados`, tabela `progress` | uma linha por livro |
| Desafios vencidos, melhor pontuação e tentativas | IndexedDB `literadados`, tabela `games` | uma linha por capítulo |
| Anotações dos capítulos | IndexedDB `literadados`, tabela `notes` | texto e data de cada anotação |
| Nome no Diário de Bordo, modo de leitura, fonte, som e vibração | IndexedDB `literadados`, tabela `settings` | registro `prefs` |
| Arquivos do app (livros, ilustrações, fontes) | Cache Storage do service worker | permite o uso offline |

O banco é criado pelo [Dexie](https://dexie.org/) (esquema em [`src/db.ts`](src/db.ts)). Consequências práticas:

- **Nada é enviado para a internet**: os dados não saem do aparelho.
- Os dados **não sincronizam** entre celular, computador ou navegadores diferentes.
- Limpar os dados do site no navegador, usar aba anônima ou desinstalar o app **apaga o progresso**. Em **Ajustes › Recomeçar a expedição** também é possível apagar tudo.
- Para guardar uma cópia, exporte o **Diário de Bordo** em Markdown, imagem ou PDF.
- Para inspecionar: DevTools do navegador › *Application* › *IndexedDB* › `literadados`.

O app explica isso em **Ajustes › Onde ficam seus dados**, e há avisos curtos na estante, nas anotações e no Diário de Bordo.

## Tecnologia

- **React 19 + TypeScript + Vite**, **Tailwind CSS v4**
- **PWA offline-first** com `vite-plugin-pwa`/Workbox: todo o app, fontes, ilustrações e conteúdo dos 3 livros ficam em cache
- **IndexedDB via Dexie** para progresso, pontuações, anotações e preferências
- **Virada de página 3D** própria em CSS (`rotateY` em torno da lombada, sombras dinâmicas, verso de papel), acompanhando o gesto de arrastar
- Mobile-first: controles na zona do polegar, swipe, modos **Dia / Sépia / Noite**, ajuste de fonte, som de papel sintetizado (Web Audio) e vibração (`navigator.vibrate`), ambos desligáveis

## Design

A identidade visual segue a imagem de referência em [`docs/referencia-visual.png`](docs/referencia-visual.png): livro antigo aberto, páginas de pergaminho, moldura de couro com filete dourado, faixas (ribbons) com pontas dobradas, títulos em serifa (Playfair Display + Lora) e três atmosferas de cor — oceano turquesa, floresta violeta e pôr do sol com noite estrelada. As capas dos livros são recortes dessa imagem, e cada um dos 15 capítulos tem uma ilustração própria em SVG ([`src/components/ChapterArt.tsx`](src/components/ChapterArt.tsx)) ligada ao seu conteúdo: as redes do Nautilus, a hélice e o filtro, os compartimentos Bronze/Silver/Gold, a garrafa “Beba-me”, o sorriso do Gato, o tribunal de cartas, a mesa do chá, a rosa sob a redoma, o carneiro na caixa, o acendedor de lampiões, os baobás e a raposa.

## Rodando localmente

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # build de produção em dist/
npm run preview   # serve o build (com service worker) em http://localhost:4173
```

Para publicar numa subpasta (ex.: GitHub Pages), defina `BASE_PATH=/Literadados/` no build. O workflow em `.github/workflows/deploy.yml` faz isso automaticamente a cada push na `main` (é preciso ativar **Settings → Pages → Source: GitHub Actions**).

## Estrutura

```
src/
  data/        conteúdo dos 3 livros e referências
  components/  estante, leitor, virada de página, camadas, diário, ajustes
  games/       os 10 mini-jogos
  lib/         roteador por hash, feedback tátil/sonoro, relatório, matemática
  db.ts        esquema Dexie (IndexedDB)
public/        favicon, ícones do manifest e thumbnail (og-image.png)
```
