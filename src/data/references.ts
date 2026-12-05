import type { Reference } from '../types'

// Arquivos da pasta do Google Drive "Engenharia, ciência e análise de dados" usados como base.
export const drive = {
  planoIA: {
    kind: 'drive',
    title: 'Planejamento Detalhado: Engenharia de Dados e IA',
    note: 'Pasta "Engenharia, ciência e análise de dados" › Área de Dados _ book',
  },
  planoPython: {
    kind: 'drive',
    title: 'Planejamento Engenharia Dados com Python',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  literatura: {
    kind: 'drive',
    title: 'Literatura Clássica para eBook de Engenharia de Dados (planilha)',
    note: 'Pasta "Engenharia, ciência e análise de dados" › Área de Dados _ book',
  },
  ranking: {
    kind: 'drive',
    title: 'A Literatura no Universo dos Dados: Ranking e Analogias.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados" › Área de Dados _ book',
  },
  sql: { kind: 'drive', title: 'SQL.pdf', note: 'Pasta "Engenharia, ciência e análise de dados"' },
  apostilaBD: {
    kind: 'drive',
    title: 'Apostila_Banco_de_Dados.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  roadmap: { kind: 'drive', title: 'Roadmap-Dados.pdf', note: 'Pasta "Engenharia, ciência e análise de dados"' },
  dadosAbertos: {
    kind: 'drive',
    title: 'Módulo 1 - Conceitos de Dados Abertos.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  mochileiro: {
    kind: 'drive',
    title: 'O Guia do Mochileiro Python — Kenneth Reitz & Tanya Schlusser',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  dsZero: {
    kind: 'drive',
    title: 'Data Science do zero - Primeiras regras.pdf (Joel Grus)',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  introProb: {
    kind: 'drive',
    title: 'Introdução à Probabilidade.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  probability: { kind: 'drive', title: 'Probability.pdf', note: 'Pasta "Engenharia, ciência e análise de dados"' },
  bayes: {
    kind: 'drive',
    title: 'Slides - Classificação Bayesiana.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  introDS: {
    kind: 'drive',
    title: 'Introdução a ciência de dados.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  dsAlgoritmos: {
    kind: 'drive',
    title: 'Ciência de dados: algoritmos e aplicações.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  introML: {
    kind: 'drive',
    title: 'Introdução a Data Science: Algoritmos de Machine Learning e métodos.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  prepDados: {
    kind: 'drive',
    title: 'Atividade de fixação - Preparação de dados 04 - Machine Learning (2020).pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  knaflic: {
    kind: 'drive',
    title: 'Storytelling com Dados — Cole Nussbaumer Knaflic (Alta Books)',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  storytellingGraficos: {
    kind: 'drive',
    title: 'Unidade II - Data Storytelling - Gráficos.pdf',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
  morville: {
    kind: 'drive',
    title: 'Information Architecture — Peter Morville & Louis Rosenfeld',
    note: 'Pasta "Engenharia, ciência e análise de dados"',
  },
} satisfies Record<string, Reference>

export const ext = {
  fde: {
    kind: 'livro',
    title: 'Fundamentals of Data Engineering',
    author: 'Joe Reis & Matt Housley (O’Reilly, 2022)',
  },
  ddia: {
    kind: 'livro',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann (O’Reilly, 2017)',
  },
  kimball: {
    kind: 'livro',
    title: 'The Data Warehouse Toolkit, 3ª ed.',
    author: 'Ralph Kimball & Margy Ross (Wiley, 2013)',
  },
  airflow: { kind: 'doc', title: 'Apache Airflow — Tutorial oficial', url: 'https://airflow.apache.org/docs/' },
  gx: { kind: 'doc', title: 'Great Expectations — Documentação', url: 'https://docs.greatexpectations.io/' },
  kafka: { kind: 'doc', title: 'Apache Kafka — Introduction', url: 'https://kafka.apache.org/intro' },
  sparkSS: {
    kind: 'doc',
    title: 'Spark Structured Streaming Programming Guide',
    url: 'https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html',
  },
  delta: { kind: 'doc', title: 'Delta Lake — Medallion Architecture', url: 'https://docs.delta.io/' },
  pandas: { kind: 'doc', title: 'pandas — 10 minutes to pandas', url: 'https://pandas.pydata.org/docs/' },
  islr: {
    kind: 'livro',
    title: 'An Introduction to Statistical Learning (ISLP)',
    author: 'James, Witten, Hastie, Tibshirani & Taylor (Springer, 2023)',
  },
  geron: {
    kind: 'livro',
    title: 'Mãos à Obra: Aprendizado de Máquina com Scikit-Learn, Keras & TensorFlow',
    author: 'Aurélien Géron (Alta Books)',
  },
  sklearn: { kind: 'doc', title: 'scikit-learn — User Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
  tukey: { kind: 'livro', title: 'Exploratory Data Analysis', author: 'John W. Tukey (Addison-Wesley, 1977)' },
  leanAnalytics: {
    kind: 'livro',
    title: 'Lean Analytics',
    author: 'Alistair Croll & Benjamin Yoskovitz (O’Reilly, 2013)',
  },
  few: {
    kind: 'livro',
    title: 'Information Dashboard Design',
    author: 'Stephen Few (Analytics Press, 2013)',
  },
  tufte: {
    kind: 'livro',
    title: 'The Visual Display of Quantitative Information',
    author: 'Edward Tufte (Graphics Press, 2001)',
  },
  ohno: {
    kind: 'livro',
    title: 'O Sistema Toyota de Produção',
    author: 'Taiichi Ohno (Bookman, 1997) — origem dos 5 Porquês',
  },
  kohavi: {
    kind: 'livro',
    title: 'Trustworthy Online Controlled Experiments',
    author: 'Ron Kohavi, Diane Tang & Ya Xu (Cambridge, 2020)',
  },
  verne: { kind: 'livro', title: 'Vinte Mil Léguas Submarinas', author: 'Jules Verne (1870)' },
  carroll: { kind: 'livro', title: 'Alice no País das Maravilhas', author: 'Lewis Carroll (1865)' },
  exupery: { kind: 'livro', title: 'O Pequeno Príncipe', author: 'Antoine de Saint-Exupéry (1943)' },
} satisfies Record<string, Reference>
