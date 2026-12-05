import type { Book } from '../types'
import alice from '../assets/art/alice.webp'
import cristal from '../assets/art/cristal.webp'
import { drive, ext } from './references'

export const ciencia: Book = {
  id: 'ciencia',
  order: 2,
  area: 'Ciência de Dados',
  role: 'O Explorador',
  classic: 'Alice no País das Maravilhas',
  author: 'Lewis Carroll',
  year: 1865,
  tagline: 'Explora o desconhecido para prever tendências futuras.',
  analogy: 'Alice testando hipóteses em um mundo ilógico reflete a experimentação e a descoberta.',
  focus:
    'Desenvolver algoritmos e modelos preditivos. Transforma incertezas e perguntas abertas em insights estratégicos para o negócio.',
  quote: '“Cada vez mais curioso!” — Alice',
  icon: 'flask',
  cover: alice,
  art: cristal,
  theme: { primary: '#6b3fa0', deep: '#3a1f5e', accent: '#d9a6f2', glow: '#8e5bc7', ribbon: '#d8c3ee' },
  chapters: [
    {
      id: 'cie-1',
      number: 1,
      title: 'Beba-me: Mudando de Escala',
      topic: 'Análise Exploratória de Dados (EDA)',
      metaphor: 'A poção “Beba-me” e o bolo “Coma-me” = mudar de escala e de perspectiva para enxergar os dados',
      epigraph: {
        text: '“Quem sou eu, afinal? Ah, esse é o grande enigma!”',
        source: 'Alice, Alice no País das Maravilhas, cap. 2',
      },
      story: [
        'Alice encontra uma garrafinha com a etiqueta “Beba-me”. Encolhe até caber pela portinha; depois come um bolo e cresce até bater a cabeça no teto. O mesmo salão parece completamente diferente em cada tamanho.',
        'A Análise Exploratória de Dados, proposta por John Tukey, é exatamente esse exercício de mudar de escala antes de acreditar em qualquer conclusão. Olhamos o conjunto inteiro (formato, tipos, nulos), encolhemos para ver cada variável (distribuição, média, mediana, desvio-padrão) e crescemos para ver relações entre variáveis (correlação, dispersão).',
        'Às vezes a escala original engana: uma renda com cauda longa parece um único pico com alguns pontos perdidos. Aplicar um logaritmo é como beber a poção: a distribuição se revela. Padronizar variáveis (z-score) deixa todas no mesmo tamanho, para que nenhuma domine as outras só por ter números maiores.',
        'E cuidado com os outliers: alguns são erros de digitação (uma idade de 999 anos), outros são a descoberta mais importante do estudo. Antes de apagar, investigue. Alice nunca descartava uma porta só porque era pequena demais.',
      ],
      keyIdea: 'Antes de modelar, explore: distribuições, escalas, relações e outliers contam a história real dos dados.',
      concepts: ['Estatística descritiva', 'Distribuições e transformação log', 'Padronização (z-score)', 'Detecção de outliers (IQR)'],
      code: {
        language: 'python',
        filename: 'eda_beba_me.py',
        label: 'Python · pandas + seaborn',
        explanation:
          'Panorama do dataset, transformação logarítmica para revelar a distribuição da renda, padronização e detecção de outliers pela regra do IQR.',
        source: `import numpy as np
import pandas as pd
import seaborn as sns
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("clientes.csv")

# 1) Panorama: tamanho, tipos e nulos
print(df.shape)
print(df.dtypes)
print(df.isna().mean().sort_values(ascending=False).head())

# 2) Encolher: olhar cada variável
print(df.describe().T[["mean", "50%", "std", "min", "max"]])

# 3) "Beba-me": a escala log revela a cauda longa da renda
df["log_renda"] = np.log1p(df["renda"])
sns.histplot(df, x="log_renda", kde=True)

# 4) Mesmo tamanho para todos: padronização (z-score)
num = ["idade", "renda", "compras_ano"]
df[[c + "_z" for c in num]] = StandardScaler().fit_transform(df[num])

# 5) Outliers pela regra do IQR (investigue antes de apagar!)
q1, q3 = df["renda"].quantile([0.25, 0.75])
iqr = q3 - q1
outliers = df[(df["renda"] < q1 - 1.5 * iqr) | (df["renda"] > q3 + 1.5 * iqr)]
print(f"{len(outliers)} possíveis outliers para investigar")

# 6) Crescer: relações entre variáveis
print(df[num].corr().round(2))`,
      },
      system: {
        title: 'EDA antes de um modelo de crédito',
        context: 'Cada parada é uma mudança de escala.',
        nodes: [
          { id: 'dados', label: 'Base de clientes', icon: '🗂️', x: 10, y: 50, detail: '200 mil clientes, 40 colunas, extraídos da camada Silver.' },
          { id: 'perfil', label: 'Perfil do dataset', icon: '🔍', x: 32, y: 22, detail: 'Tipos, nulos e cardinalidade. Revela 12% de renda ausente.' },
          { id: 'uni', label: 'Univariada', icon: '📏', x: 32, y: 78, detail: 'Histogramas mostram renda com cauda longa: aplica-se log.' },
          { id: 'bi', label: 'Bivariada', icon: '🔗', x: 60, y: 50, detail: 'Correlação entre atraso e uso do limite; dispersão por faixa etária.' },
          { id: 'hip', label: 'Hipóteses', icon: '💡', x: 86, y: 30, detail: 'Lista de hipóteses para o modelo e para testar com o negócio.' },
          { id: 'feat', label: 'Features', icon: '🧪', x: 86, y: 74, detail: 'Variáveis transformadas, padronizadas e documentadas.' },
        ],
        edges: [['dados', 'perfil'], ['dados', 'uni'], ['perfil', 'bi'], ['uni', 'bi'], ['bi', 'hip'], ['bi', 'feat']],
        caseStudy:
          'Uma fintech ia treinar um modelo de crédito direto na base bruta. A EDA mostrou que 12% das rendas estavam ausentes justamente nos clientes mais novos e que a renda tinha cauda longa. Tratar a ausência como informação e usar log(renda) evitou um modelo enviesado contra jovens.',
      },
      game: {
        type: 'quiz',
        title: 'O salão das portinhas',
        prompt: 'Escolha a poção certa para cada porta. Cada resposta muda sua escala!',
        questions: [
          {
            q: 'A renda dos clientes tem muitos valores pequenos e poucos enormes. Qual transformação revela melhor a distribuição?',
            options: ['Elevar ao quadrado', 'Aplicar logaritmo', 'Arredondar para inteiros', 'Ordenar a coluna'],
            answer: 1,
            why: 'O log comprime a cauda longa e revela a forma da distribuição.',
          },
          {
            q: 'Num conjunto de idades aparece o valor 999. O que fazer primeiro?',
            options: ['Apagar a linha imediatamente', 'Investigar a origem do valor', 'Usar como está', 'Substituir por zero'],
            answer: 1,
            why: 'Investigue: pode ser código de “não informado”, erro de digitação ou algo real.',
          },
          {
            q: 'Qual medida de centro é mais resistente a outliers?',
            options: ['Média', 'Mediana', 'Máximo', 'Soma'],
            answer: 1,
            why: 'A mediana depende da posição, não do tamanho dos extremos.',
          },
          {
            q: 'Por que padronizar idade (0–100) e renda (0–100.000) antes de um algoritmo baseado em distâncias?',
            options: ['Para deixar o dataset menor', 'Para a renda não dominar só por ter números maiores', 'Para remover nulos', 'Não faz diferença'],
            answer: 1,
            why: 'Sem padronização, a variável de maior escala domina o cálculo de distância.',
          },
        ],
        success: 'Você atravessou a portinha no tamanho certo!',
      },
      references: [drive.dsZero, drive.introDS, drive.prepDados, ext.tukey, ext.pandas, ext.carroll],
    },
    {
      id: 'cie-2',
      number: 2,
      title: 'O Sorriso do Gato de Cheshire',
      topic: 'Probabilidade e Estatística Bayesiana',
      metaphor: 'O sorriso que permanece quando o gato some = a crença que se atualiza a cada nova evidência',
      epigraph: {
        text: '“Bem! Já vi muitas vezes um gato sem sorriso, mas um sorriso sem gato! É a coisa mais curiosa que já vi na vida!”',
        source: 'Alice, Alice no País das Maravilhas, cap. 6',
      },
      story: [
        'O Gato de Cheshire aparece e desaparece aos poucos: primeiro a cauda, depois o corpo, até restar só o sorriso. Alice nunca sabe ao certo onde ele está, apenas o quão provável é que ele esteja ali.',
        'A probabilidade é a linguagem da incerteza. A estatística bayesiana acrescenta uma ideia poderosa: começamos com uma crença inicial (a priori), observamos evidências e atualizamos para uma crença posterior. O Teorema de Bayes faz essa conta: P(H|E) = P(E|H) · P(H) / P(E).',
        'O exemplo clássico é o exame médico. Uma doença rara atinge 1% das pessoas. O teste acerta 95% dos doentes (sensibilidade), mas dá falso positivo em 5% dos saudáveis. Se o resultado deu positivo, a chance real de doença é de apenas cerca de 16%, porque existem muito mais saudáveis do que doentes para gerar falsos alarmes. Ignorar a taxa-base é o erro mais comum na interpretação de dados.',
        'Classificadores como o Naive Bayes usam a mesma lógica para separar e-mails em spam ou não spam: cada palavra é uma evidência que faz o sorriso aparecer um pouco mais ou um pouco menos.',
      ],
      keyIdea: 'Bayes: crença posterior = verossimilhança × crença a priori, normalizada. Nunca ignore a taxa-base.',
      concepts: ['Probabilidade condicional', 'Teorema de Bayes', 'Priori, verossimilhança e posteriori', 'Classificador Naive Bayes'],
      code: {
        language: 'python',
        filename: 'cheshire_bayes.py',
        label: 'Python · Bayes à mão + scikit-learn',
        explanation:
          'Calcula a probabilidade posterior do exame positivo e treina um classificador Naive Bayes multinomial para detectar spam.',
        source: `# 1) O sorriso sem o gato: Bayes à mão
prior = 0.01          # P(doença)
sens = 0.95           # P(positivo | doença)
falso_pos = 0.05      # P(positivo | saudável)

p_pos = sens * prior + falso_pos * (1 - prior)   # probabilidade total
posterior = sens * prior / p_pos
print(f"P(doença | positivo) = {posterior:.1%}")  # ≈ 16.1%

# 2) Naive Bayes: cada palavra é uma evidência
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

emails = ["ganhe dinheiro rápido agora", "reunião amanhã às 10h",
          "promoção imperdível clique já", "segue o relatório do projeto"]
rotulos = ["spam", "ok", "spam", "ok"]

modelo = make_pipeline(CountVectorizer(), MultinomialNB())
modelo.fit(emails, rotulos)

novo = ["clique e ganhe uma promoção"]
print(modelo.predict(novo), modelo.predict_proba(novo).round(2))`,
      },
      system: {
        title: 'Filtro antifraude bayesiano',
        context: 'A crença sobre uma transação se atualiza a cada sinal.',
        nodes: [
          { id: 'prior', label: 'Taxa-base', icon: '🎲', x: 12, y: 50, detail: 'Historicamente, 0,2% das transações são fraude: a crença a priori.' },
          { id: 'e1', label: 'Sinal: país novo', icon: '🌍', x: 38, y: 20, detail: 'Fraudes ocorrem 8× mais em países nunca usados pelo cliente.' },
          { id: 'e2', label: 'Sinal: valor alto', icon: '💰', x: 38, y: 80, detail: 'Valor 5× acima da média do cliente aumenta a verossimilhança.' },
          { id: 'post', label: 'Posterior', icon: '😼', x: 64, y: 50, detail: 'A probabilidade atualizada é recalculada a cada sinal.' },
          { id: 'acao', label: 'Decisão', icon: '🛑', x: 88, y: 50, detail: 'Acima de 30%: pede confirmação no app; acima de 80%: bloqueia.' },
        ],
        edges: [['prior', 'post'], ['e1', 'post'], ['e2', 'post'], ['post', 'acao']],
        caseStudy:
          'Uma operadora de cartões combinava regras fixas que bloqueavam clientes demais. Ao modelar a fraude de forma bayesiana, partindo da taxa-base e atualizando com cada sinal, passou a pedir confirmação só quando a crença posterior era alta, reduzindo bloqueios indevidos sem deixar fraudes passarem.',
      },
      game: {
        type: 'bayes',
        title: 'Onde está o Gato?',
        prompt: 'Arraste o sorriso para estimar a probabilidade posterior. Acerte com margem de 5 pontos percentuais.',
        scenario:
          'No bosque, 1% das árvores esconde o Gato de Cheshire. Quando o Gato está na árvore, você vê um sorriso em 95% das vezes. Mas em 5% das árvores vazias, a luz forma um falso sorriso. Você viu um sorriso! Qual a chance de o Gato estar mesmo ali?',
        prior: 0.01,
        sensitivity: 0.95,
        falsePositive: 0.05,
        success: 'O Gato sorri para você: a taxa-base não te enganou!',
      },
      references: [drive.introProb, drive.probability, drive.bayes, drive.dsZero, ext.islr, ext.carroll],
    },
    {
      id: 'cie-3',
      number: 3,
      title: 'O Julgamento da Rainha de Copas',
      topic: 'Machine Learning Supervisionado',
      metaphor: 'O tribunal que aprende com veredictos passados = modelos que aprendem com exemplos rotulados',
      epigraph: {
        text: '“Primeiro a sentença, depois o veredicto!”, gritou a Rainha.',
        source: 'Alice no País das Maravilhas, cap. 12',
      },
      story: [
        'No tribunal da Rainha de Copas, o Valete é acusado de roubar as tortas. A Rainha quer a sentença antes do veredicto, e Alice protesta: um julgamento justo precisa de evidências e de critérios.',
        'O aprendizado supervisionado é o tribunal justo. Damos ao modelo muitos casos já julgados: exemplos com atributos (features) e a resposta correta (rótulo). Ele aprende uma regra que separa as classes e, depois, julga casos novos. Quando o rótulo é uma categoria (fraude ou não, culpado ou inocente), é classificação; quando é um número (preço, demanda), é regressão.',
        'Algoritmos diferentes desenham fronteiras diferentes: a regressão logística traça uma linha; árvores de decisão fazem perguntas sucessivas, como um interrogatório; florestas aleatórias reúnem um júri de muitas árvores e decidem por votação.',
        'E, ao contrário da Rainha, avaliamos o veredicto com dados que o modelo nunca viu (conjunto de teste), medindo acurácia, precisão e recall. Precisão responde “dos que condenei, quantos eram culpados?”; recall responde “dos culpados, quantos eu peguei?”.',
      ],
      keyIdea: 'Supervisionado = aprender com exemplos rotulados e julgar casos novos; avalie sempre em dados de teste.',
      concepts: ['Features e rótulos', 'Classificação vs regressão', 'Fronteira de decisão', 'Precisão, recall e matriz de confusão'],
      code: {
        language: 'python',
        filename: 'tribunal_rainha.py',
        label: 'Python · scikit-learn',
        explanation:
          'Separa treino e teste, monta um pipeline com padronização e floresta aleatória, avalia com precisão/recall e mostra as features mais importantes.',
        source: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix

df = pd.read_csv("transacoes_rotuladas.csv")
X = df[["valor", "hora", "distancia_casa_km", "compras_24h"]]
y = df["fraude"]                      # rótulo: veredictos passados

X_tr, X_te, y_tr, y_te = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)

juri = make_pipeline(
    StandardScaler(),
    RandomForestClassifier(n_estimators=300, class_weight="balanced",
                           random_state=42),
)
juri.fit(X_tr, y_tr)

pred = juri.predict(X_te)             # julga casos nunca vistos
print(confusion_matrix(y_te, pred))
print(classification_report(y_te, pred, digits=3))

importancias = juri[-1].feature_importances_
print(pd.Series(importancias, index=X.columns).sort_values(ascending=False))`,
      },
      system: {
        title: 'Classificador de churn em telecom',
        context: 'Do histórico rotulado à decisão diária.',
        nodes: [
          { id: 'hist', label: 'Histórico rotulado', icon: '📚', x: 10, y: 50, detail: '24 meses de clientes com rótulo: cancelou ou ficou.' },
          { id: 'feat', label: 'Feature store', icon: '🧮', x: 32, y: 50, detail: 'Uso de dados, reclamações, tempo de contrato, atrasos.' },
          { id: 'train', label: 'Treino', icon: '🏋️', x: 54, y: 22, detail: 'Floresta aleatória com validação cruzada.' },
          { id: 'teste', label: 'Teste', icon: '⚖️', x: 54, y: 78, detail: 'Recall de 78% nos que cancelariam, precisão de 64%.' },
          { id: 'score', label: 'Score diário', icon: '🎯', x: 78, y: 50, detail: 'Todo dia cada cliente recebe uma probabilidade de churn.' },
          { id: 'crm', label: 'CRM retenção', icon: '📞', x: 92, y: 82, detail: 'Os 5% de maior risco recebem oferta personalizada.' },
        ],
        edges: [['hist', 'feat'], ['feat', 'train'], ['train', 'teste'], ['teste', 'score'], ['score', 'crm']],
        caseStudy:
          'Uma operadora usa o histórico de quem cancelou para treinar um classificador. Diariamente, cada cliente recebe um score de risco e a equipe de retenção liga primeiro para os mais prováveis de sair, com ofertas que custam menos do que conquistar um cliente novo.',
      },
      game: {
        type: 'separator',
        title: 'Separe os soldados de copas e de espadas',
        prompt: 'Arraste as duas bandeiras para traçar a fronteira de decisão. Copas de um lado, espadas do outro. Precisa de 90% de acerto antes que a Rainha grite “cortem-lhe a cabeça!”.',
        target: 0.9,
        success: 'Veredicto justo! A Rainha guardou a espada… por enquanto.',
      },
      references: [drive.introML, drive.dsAlgoritmos, drive.dsZero, ext.sklearn, ext.geron, ext.carroll],
    },
    {
      id: 'cie-4',
      number: 4,
      title: 'A Festa do Chá Maluco',
      topic: 'Machine Learning Não Supervisionado',
      metaphor: 'Convidados que se agrupam sozinhos à mesa = clusterização sem rótulos',
      epigraph: {
        text: '“Não há lugar! Não há lugar!”, gritaram quando viram Alice chegando.',
        source: 'Alice no País das Maravilhas, cap. 7',
      },
      story: [
        'Na mesa do Chapeleiro Maluco é sempre hora do chá. Ninguém distribuiu lugares marcados, mas os convidados se agrupam sozinhos: os que gostam de enigmas, os que só querem dormir no bule, os que trocam de cadeira sem parar.',
        'No aprendizado não supervisionado não existe rótulo. O algoritmo procura estrutura escondida nos dados. A clusterização agrupa pontos parecidos: o K-Means escolhe K centros, atribui cada ponto ao centro mais próximo, move os centros para a média do grupo e repete até estabilizar.',
        'Mas quantos grupos existem? O método do cotovelo testa vários K e observa a inércia (a soma das distâncias ao centro). A inércia sempre cai quando K aumenta, mas há um ponto, o cotovelo, a partir do qual novos grupos quase não ajudam. A métrica de silhueta confirma se os grupos estão bem separados.',
        'Segmentar clientes, detectar anomalias e reduzir dimensões (PCA) são usos clássicos. Lembre-se: o algoritmo encontra grupos, mas dar sentido a eles, como “caçadores de promoção” ou “fiéis premium”, é trabalho do cientista junto com o negócio.',
      ],
      keyIdea: 'Sem rótulos, procuramos estrutura: K-Means agrupa por proximidade e o cotovelo ajuda a escolher K.',
      concepts: ['Aprendizado não supervisionado', 'K-Means', 'Método do cotovelo e silhueta', 'Segmentação e PCA'],
      code: {
        language: 'python',
        filename: 'cha_maluco_kmeans.py',
        label: 'Python · K-Means + cotovelo',
        explanation:
          'Padroniza as variáveis, calcula a inércia e a silhueta para vários K, escolhe o cotovelo e descreve cada segmento pela média das variáveis.',
        source: `import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

df = pd.read_csv("clientes_rfm.csv")      # recência, frequência, valor
X = StandardScaler().fit_transform(df[["recencia", "frequencia", "valor"]])

# Método do cotovelo + silhueta
for k in range(2, 9):
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(X)
    print(k, round(km.inertia_, 1), round(silhouette_score(X, km.labels_), 3))

# Escolhido o cotovelo (ex.: k=3), cada convidado ganha seu lugar
km = KMeans(n_clusters=3, n_init=10, random_state=42).fit(X)
df["segmento"] = km.labels_

# Dar sentido aos grupos é trabalho humano
print(df.groupby("segmento")[["recencia", "frequencia", "valor"]].mean().round(1))`,
      },
      system: {
        title: 'Segmentação RFM de um marketplace',
        context: 'Os grupos surgem sozinhos; o nome vem do negócio.',
        nodes: [
          { id: 'tx', label: 'Transações', icon: '🧾', x: 10, y: 50, detail: 'Dois anos de compras de 1,2 milhão de clientes.' },
          { id: 'rfm', label: 'Cálculo RFM', icon: '🧮', x: 32, y: 50, detail: 'Recência, frequência e valor monetário por cliente.' },
          { id: 'km', label: 'K-Means', icon: '🫖', x: 56, y: 50, detail: 'K=4 pelo cotovelo; silhueta de 0,52.' },
          { id: 's1', label: 'Fiéis premium', icon: '👑', x: 84, y: 16, detail: 'Compram muito e com frequência: programa VIP.' },
          { id: 's2', label: 'Em risco', icon: '⏳', x: 84, y: 50, detail: 'Eram frequentes e sumiram: campanha de reativação.' },
          { id: 's3', label: 'Caçadores de promo', icon: '🏷️', x: 84, y: 84, detail: 'Só compram com desconto: cupons segmentados.' },
        ],
        edges: [['tx', 'rfm'], ['rfm', 'km'], ['km', 's1'], ['km', 's2'], ['km', 's3']],
        caseStudy:
          'Um marketplace enviava a mesma campanha para todos. Com K-Means sobre RFM, encontrou quatro grupos naturais. Cupons passaram a ir só para os caçadores de promoção, e os fiéis premium ganharam frete grátis, aumentando a margem sem perder vendas.',
      },
      game: {
        type: 'kmeans',
        title: 'Quantas mesas na festa?',
        prompt: 'Escolha K, rode o K-Means e observe a curva de inércia. Encontre o cotovelo: o número de grupos que realmente existe.',
        trueK: 3,
        success: 'Hora do chá! Cada convidado encontrou sua mesa.',
      },
      references: [drive.introML, drive.dsAlgoritmos, drive.introDS, ext.sklearn, ext.islr, ext.carroll],
    },
    {
      id: 'cie-5',
      number: 5,
      title: 'Crescer Demais, Encolher Demais',
      topic: 'Overfitting, Underfitting e Validação Cruzada',
      metaphor: 'Alice gigante ou minúscula demais para a porta = modelo complexo ou simples demais',
      epigraph: {
        text: '“Agora estou me esticando como o maior telescópio que já existiu! Adeus, pés!”',
        source: 'Alice, Alice no País das Maravilhas, cap. 2',
      },
      story: [
        'Alice quer atravessar a portinha para o jardim. Quando está grande demais, não passa; pequena demais, não alcança a chave na mesa. Só no tamanho certo a passagem funciona.',
        'Modelos sofrem do mesmo dilema. O underfitting é a Alice minúscula: um modelo simples demais, que não captura o padrão e erra até nos dados de treino. O overfitting é a Alice gigante: um modelo tão complexo que decora o ruído do treino, com erro quase zero ali, e fracassa com dados novos. É o equilíbrio entre viés e variância.',
        'Como encontrar o tamanho certo sem trapacear? Com a validação cruzada: dividimos o treino em K partes, treinamos em K−1 e validamos na restante, girando até cada parte ter servido de validação. A média dos erros estima como o modelo se comportará no mundo real.',
        'Regularização (Ridge, Lasso), poda de árvores, mais dados e parada antecipada são as poções que ajustam o tamanho. E o conjunto de teste fica trancado até o final, como a chave na mesa de vidro.',
      ],
      keyIdea: 'Underfitting erra tudo; overfitting decora o treino. A validação cruzada encontra a complexidade certa.',
      concepts: ['Viés vs variância', 'Overfitting e underfitting', 'Validação cruzada K-fold', 'Regularização'],
      code: {
        language: 'python',
        filename: 'tamanho_certo.py',
        label: 'Python · validação cruzada de complexidade',
        explanation:
          'Compara polinômios de grau 1 a 15 com validação cruzada de 5 dobras e escolhe o grau com menor erro de validação. Depois aplica regularização Ridge.',
        source: `import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.model_selection import cross_validate

rng = np.random.default_rng(42)
X = np.sort(rng.uniform(0, 1, 60)).reshape(-1, 1)
y = np.sin(2 * np.pi * X).ravel() + rng.normal(0, 0.2, 60)

resultados = {}
for grau in range(1, 16):
    modelo = make_pipeline(PolynomialFeatures(grau), LinearRegression())
    cv = cross_validate(modelo, X, y, cv=5, return_train_score=True,
                        scoring="neg_mean_squared_error")
    resultados[grau] = (-cv["train_score"].mean(), -cv["test_score"].mean())

for grau, (tr, va) in resultados.items():
    print(f"grau {grau:2d} | treino {tr:.3f} | validação {va:.3f}")

melhor = min(resultados, key=lambda g: resultados[g][1])
print("Tamanho certo para a porta: grau", melhor)

# Poção de regularização: grau alto, mas "encolhido" pelo Ridge
ridge = make_pipeline(PolynomialFeatures(12), StandardScaler(), Ridge(alpha=1.0))`,
      },
      system: {
        title: 'Previsão de demanda com validação temporal',
        context: 'O teste fica trancado até o fim.',
        nodes: [
          { id: 'dados', label: 'Histórico de vendas', icon: '📦', x: 10, y: 50, detail: '3 anos de vendas diárias por produto.' },
          { id: 'split', label: 'Separar teste', icon: '🔐', x: 30, y: 50, detail: 'Os últimos 3 meses ficam trancados para o teste final.' },
          { id: 'cv', label: 'Validação cruzada', icon: '🔁', x: 54, y: 22, detail: 'TimeSeriesSplit: valida sempre no futuro, nunca no passado.' },
          { id: 'tune', label: 'Ajuste de complexidade', icon: '🎚️', x: 54, y: 78, detail: 'Profundidade das árvores e regularização escolhidas pelo erro de validação.' },
          { id: 'teste', label: 'Teste final', icon: '🗝️', x: 78, y: 50, detail: 'Uma única avaliação honesta antes de ir para produção.' },
          { id: 'monit', label: 'Monitoramento', icon: '📉', x: 92, y: 84, detail: 'Acompanha o drift: se o erro subir, re-treina.' },
        ],
        edges: [['dados', 'split'], ['split', 'cv'], ['cv', 'tune'], ['tune', 'teste'], ['teste', 'monit']],
        caseStudy:
          'Um supermercado tinha um modelo com erro quase zero no treino que errava feio na Páscoa. Era overfitting: o modelo decorara ruídos. Com validação cruzada temporal e regularização, o erro de treino subiu um pouco, mas a previsão das semanas seguintes ficou muito mais confiável, reduzindo perdas de perecíveis.',
      },
      game: {
        type: 'overfit',
        title: 'Antes que a Rainha chegue',
        prompt: 'Ajuste a complexidade do modelo (grau do polinômio) até encontrar o menor erro de validação. Você tem pouco tempo: a Rainha está chegando!',
        seconds: 45,
        success: 'Tamanho perfeito! Você passou pela portinha e chegou ao jardim.',
      },
      references: [drive.introML, drive.prepDados, drive.dsAlgoritmos, ext.islr, ext.sklearn, ext.carroll],
    },
  ],
}
