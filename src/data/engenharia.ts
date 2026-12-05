import type { Book } from '../types'
import nautilus from '../assets/art/nautilus.webp'
import pipes from '../assets/art/pipes.webp'
import { drive, ext } from './references'

export const engenharia: Book = {
  id: 'engenharia',
  order: 1,
  area: 'Engenharia de Dados',
  role: 'O Construtor',
  classic: 'Vinte Mil Léguas Submarinas',
  author: 'Jules Verne',
  year: 1870,
  tagline: 'Constrói a infraestrutura e os caminhos para os dados.',
  analogy: 'O submarino Nautilus representa a infraestrutura robusta que permite navegar no oceano de dados.',
  focus:
    'Criar pipelines e arquiteturas de dados. Otimiza a coleta, o armazenamento e a movimentação de grandes volumes de informação.',
  quote: '“O mar é tudo. […] O mar é apenas o veículo de uma existência sobrenatural e prodigiosa.” — Capitão Nemo',
  icon: 'gear',
  cover: nautilus,
  art: pipes,
  theme: { primary: '#1f6f78', deep: '#0e3b4a', accent: '#6fe3f0', glow: '#2e9aa6', ribbon: '#bfe3e0' },
  chapters: [
    {
      id: 'eng-1',
      number: 1,
      title: 'A Coleta de Amostras Abissais',
      topic: 'Ingestão de Dados',
      metaphor: 'Redes e sondas do Nautilus = conectores de ingestão (APIs, bancos, arquivos, eventos)',
      epigraph: {
        text: 'Nada escapava às redes do Nautilus: peixes, conchas e plantas eram recolhidos e catalogados pelo professor Aronnax.',
        source: 'Inspirado em Vinte Mil Léguas Submarinas, Parte I',
      },
      story: [
        'O professor Aronnax mal acreditava no que via pela escotilha. A cada milha, o Capitão Nemo lançava redes, sondas e garrafas de coleta para recolher amostras do abismo. Nada era trazido a bordo por acaso: cada amostra tinha um registro de profundidade, horário e posição.',
        'Na Engenharia de Dados, essa é a ingestão. Os dados vivem espalhados em fontes muito diferentes: APIs REST de parceiros, bancos transacionais (OLTP), planilhas, arquivos CSV pesados de órgãos públicos e eventos emitidos por sensores. O engenheiro constrói as “redes” que trazem tudo isso para dentro da plataforma, sem rasgar a malha e sem perder a etiqueta de origem.',
        'Há duas maneiras clássicas de lançar as redes: puxar (pull), consultando a fonte de tempos em tempos, e receber (push), quando a fonte envia eventos assim que algo acontece. Há também a captura de mudanças (CDC), que lê o diário de bordo do banco de dados, o log de transações, para saber exatamente o que mudou desde a última visita.',
        'Conselho de Nemo para todo marinheiro de dados: guarde a amostra bruta exatamente como veio do mar. Converta-a para um formato eficiente, como o Parquet colunar, carimbe metadados (fonte, data de ingestão) e só depois pense em limpá-la. Amanhã alguém vai querer reprocessá-la.',
      ],
      keyIdea: 'Ingestão confiável = conectar fontes heterogêneas, preservar o dado bruto e registrar a origem.',
      concepts: ['Fontes estruturadas, semiestruturadas e não estruturadas', 'Pull vs push', 'Change Data Capture (CDC)', 'Formato Parquet e metadados de ingestão'],
      code: {
        language: 'python',
        filename: 'ingestao_api.py',
        label: 'Python · requests + pandas → Parquet',
        explanation:
          'Extrai dados paginados de uma API REST, adiciona metadados de rastreabilidade e grava a amostra bruta, particionada por data, em formato Parquet na zona “landing” do Data Lake.',
        source: `import datetime as dt
import pandas as pd
import requests

API_URL = "https://api.exemplo.gov.br/v1/atendimentos"

def extrair_paginas(url: str, page_size: int = 500) -> list[dict]:
    """Puxa (pull) todas as páginas da API com tratamento de erro."""
    registros, pagina = [], 1
    with requests.Session() as s:
        while True:
            r = s.get(url, params={"page": pagina, "size": page_size}, timeout=30)
            r.raise_for_status()               # falha alto, nunca em silêncio
            lote = r.json()["dados"]
            if not lote:
                break
            registros.extend(lote)
            pagina += 1
    return registros

def ingerir() -> str:
    df = pd.json_normalize(extrair_paginas(API_URL))
    hoje = dt.date.today().isoformat()
    # metadados de linhagem: de onde veio e quando chegou
    df["_fonte"] = API_URL
    df["_ingerido_em"] = pd.Timestamp.utcnow()
    destino = f"datalake/landing/atendimentos/dt={hoje}/parte-0.parquet"
    df.to_parquet(destino, index=False)    # colunar e comprimido
    return destino

if __name__ == "__main__":
    print("Amostra recolhida em:", ingerir())`,
      },
      system: {
        title: 'Ingestão em um e-commerce',
        context: 'Toque em cada compartimento para ver o papel dele na coleta.',
        nodes: [
          { id: 'app', label: 'App / Site', icon: '🛒', x: 14, y: 18, detail: 'Gera eventos de clique e carrinho enviados por push para um tópico de mensagens.' },
          { id: 'oltp', label: 'Banco de pedidos', icon: '🗄️', x: 14, y: 52, detail: 'PostgreSQL transacional. O CDC (ex.: Debezium) lê o WAL e publica cada INSERT/UPDATE.' },
          { id: 'api', label: 'API de frete', icon: '🌐', x: 14, y: 84, detail: 'API REST de parceiro consultada por pull a cada hora, com paginação e retentativas.' },
          { id: 'fila', label: 'Fila de eventos', icon: '📨', x: 50, y: 34, detail: 'Kafka/PubSub recebe eventos e desacopla quem produz de quem consome.' },
          { id: 'ingest', label: 'Job de ingestão', icon: '⚙️', x: 50, y: 78, detail: 'Script Python agendado que extrai, carimba metadados e grava Parquet.' },
          { id: 'landing', label: 'Data Lake · landing', icon: '🪣', x: 86, y: 54, detail: 'Bucket S3/GCS com os dados brutos, imutáveis e particionados por data.' },
        ],
        edges: [['app', 'fila'], ['oltp', 'fila'], ['api', 'ingest'], ['fila', 'landing'], ['ingest', 'landing']],
        caseStudy:
          'Uma loja online precisa unir pedidos, cliques e fretes. Em vez de consultar o banco de produção a todo momento (o que deixaria o site lento), ela usa CDC para capturar mudanças, eventos para cliques e um job agendado para a API do parceiro. Tudo pousa bruto no Data Lake, de onde pode ser reprocessado sem incomodar as fontes.',
      },
      game: {
        type: 'sort',
        title: 'Catalogue as amostras',
        prompt: 'O professor Aronnax precisa etiquetar cada amostra recolhida. Toque numa amostra e depois no compartimento certo.',
        buckets: [
          { id: 'estruturado', label: 'Estruturado', icon: '📊' },
          { id: 'semi', label: 'Semi\u00adestruturado', icon: '🧾' },
          { id: 'nao', label: 'Não estrutu\u00adrado', icon: '🎞️' },
        ],
        items: [
          { label: 'Tabela de pedidos no PostgreSQL', bucket: 'estruturado', why: 'Linhas e colunas com schema fixo.' },
          { label: 'Resposta JSON de uma API', bucket: 'semi', why: 'Tem chaves e hierarquia, mas o schema é flexível.' },
          { label: 'Fotos de produtos', bucket: 'nao', why: 'Imagens não têm estrutura tabular.' },
          { label: 'Logs de servidor em JSON Lines', bucket: 'semi', why: 'Cada linha é um objeto com campos variáveis.' },
          { label: 'Planilha CSV do IBGE', bucket: 'estruturado', why: 'Colunas bem definidas e tipadas.' },
          { label: 'Áudio de atendimento no call center', bucket: 'nao', why: 'Precisa de transcrição para virar dado analisável.' },
        ],
        success: 'Amostras catalogadas! O Nautilus segue viagem com o porão organizado.',
      },
      references: [drive.planoPython, drive.planoIA, drive.dadosAbertos, ext.fde, ext.pandas, ext.verne],
    },
    {
      id: 'eng-2',
      number: 2,
      title: 'A Propulsão do Nautilus',
      topic: 'ETL e ELT',
      metaphor: 'Sistema de propulsão e filtragem do Nautilus = pipeline de Extração, Transformação e Carga',
      epigraph: {
        text: '“Há um agente poderoso, obediente, rápido, fácil, que se presta a todos os usos e reina a bordo: a eletricidade.”',
        source: 'Capitão Nemo, Vinte Mil Léguas Submarinas',
      },
      story: [
        'O Nautilus não queima carvão: Nemo extrai o sódio da água do mar, purifica-o e o transforma em eletricidade que move a hélice, aquece os salões e ilumina as profundezas. Matéria-prima bruta entra; energia útil sai.',
        'É exatamente o que faz um pipeline de dados. No ETL (Extract, Transform, Load), o dado é extraído, transformado num motor intermediário (limpeza, tipagem, junções, regras de negócio) e só então carregado no destino. No ELT, a ordem muda: carregamos o bruto no Data Warehouse e usamos o poder de processamento dele (SQL, dbt) para transformar lá dentro.',
        'Qual escolher? O ETL brilha quando o destino é caro ou limitado, ou quando dados sensíveis precisam ser mascarados antes de chegar. O ELT reina no Modern Data Stack, com warehouses elásticos como BigQuery e Snowflake: é mais simples reprocessar, versionar a lógica em SQL e auditar cada passo.',
        'Em qualquer caso, o filtro vem antes do motor. Validar schema, tratar nulos e remover duplicatas evita que lodo entre na hélice: um dado corrompido carregado sem validação contamina todos os relatórios que dependem dele.',
      ],
      keyIdea: 'ETL transforma antes de carregar; ELT carrega e transforma dentro do warehouse. Validar vem sempre antes de servir.',
      concepts: ['Extract, Transform, Load', 'ETL vs ELT', 'Transformação com SQL/dbt', 'Validação de schema e deduplicação'],
      code: {
        language: 'sql',
        filename: 'models/silver/stg_pedidos.sql',
        label: 'SQL · modelo dbt (ELT)',
        explanation:
          'No padrão ELT, os dados brutos já estão no warehouse. Este modelo dbt tipa colunas, remove duplicatas mantendo a versão mais recente de cada pedido e descarta registros inválidos.',
        source: `-- models/silver/stg_pedidos.sql  (dbt)
{{ config(materialized='incremental', unique_key='pedido_id') }}

with brutos as (
    select * from {{ source('landing', 'pedidos') }}
    {% if is_incremental() %}
      where _ingerido_em > (select max(_ingerido_em) from {{ this }})
    {% endif %}
),

tipados as (
    select
        cast(id as bigint)                    as pedido_id,
        cast(cliente_id as bigint)            as cliente_id,
        cast(valor_total as numeric(12, 2))   as valor_total,
        lower(trim(status))                   as status,
        cast(criado_em as timestamp)          as criado_em,
        _ingerido_em,
        row_number() over (
            partition by id order by _ingerido_em desc
        ) as versao
    from brutos
)

select *
from tipados
where versao = 1                -- deduplica: fica a versão mais nova
  and pedido_id is not null     -- filtra lodo antes da hélice
  and valor_total >= 0`,
      },
      system: {
        title: 'ELT em um banco digital',
        context: 'O fluxo do motor: do bruto ao dado confiável.',
        nodes: [
          { id: 'core', label: 'Core bancário', icon: '🏦', x: 12, y: 30, detail: 'Sistema transacional com contas e transações (OLTP).' },
          { id: 'cartoes', label: 'Processadora', icon: '💳', x: 12, y: 74, detail: 'Arquivos diários de transações de cartão enviados por SFTP.' },
          { id: 'el', label: 'Extract + Load', icon: '🚚', x: 40, y: 52, detail: 'Airbyte/Fivetran copiam os dados brutos para o warehouse sem transformar.' },
          { id: 'raw', label: 'Schema raw', icon: '🧱', x: 64, y: 22, detail: 'Tabelas brutas no BigQuery/Snowflake, idênticas à origem.' },
          { id: 'dbt', label: 'dbt (Transform)', icon: '🔧', x: 64, y: 78, detail: 'Modelos SQL versionados no Git, com testes e documentação.' },
          { id: 'marts', label: 'Marts', icon: '📈', x: 88, y: 50, detail: 'Tabelas prontas para risco, fraude e BI.' },
        ],
        edges: [['core', 'el'], ['cartoes', 'el'], ['el', 'raw'], ['raw', 'dbt'], ['dbt', 'marts']],
        caseStudy:
          'Um banco digital troca scripts ETL frágeis por ELT: as fontes são copiadas brutas para o warehouse e toda a lógica (conciliação, categorização de gastos, flags de fraude) vira SQL versionado no dbt. Quando uma regra muda, basta reprocessar a partir do raw, sem voltar às fontes.',
      },
      game: {
        type: 'sequence',
        title: 'Conecte as tubulações',
        prompt: 'Monte o pipeline na ordem certa para levar o dado do mar até o painel do capitão, sem deixar vazar dado corrompido. Cuidado com os canos furados!',
        steps: ['Extrair da fonte', 'Validar schema', 'Limpar nulos e duplicatas', 'Transformar regras de negócio', 'Carregar no warehouse'],
        decoys: ['Carregar sem validar', 'Apagar o dado bruto'],
        success: 'Pressão estável! O dado chegou limpo ao painel do Capitão Nemo.',
      },
      references: [drive.planoIA, drive.planoPython, drive.literatura, ext.fde, ext.kimball, ext.verne],
    },
    {
      id: 'eng-3',
      number: 3,
      title: 'Compartimentos Pressurizados',
      topic: 'Data Lake, Data Warehouse e Lakehouse',
      metaphor: 'Compartimentos estanques do Nautilus = camadas Bronze, Silver e Gold',
      epigraph: {
        text: 'O Nautilus era dividido em compartimentos estanques: se um casco cedesse, os outros manteriam o navio à tona.',
        source: 'Inspirado em Vinte Mil Léguas Submarinas, Parte I',
      },
      story: [
        'Aronnax percorre o Nautilus: o porão de amostras, o laboratório onde elas são estudadas e o grande salão, com a biblioteca de doze mil volumes e as vitrines de pérolas catalogadas. Cada compartimento tem uma função e uma pressão própria.',
        'Um Data Lake é o porão: aceita tudo, em qualquer formato, barato e escalável (objetos em S3 ou GCS). Um Data Warehouse é o salão: dados modelados, tipados e otimizados para consultas SQL rápidas. O Lakehouse une os dois, com formatos de tabela abertos (Delta Lake, Apache Iceberg) que dão transações ACID e “viagem no tempo” ao próprio lago.',
        'A arquitetura Medallion organiza os compartimentos em camadas. Bronze guarda o bruto, imutável. Silver contém o dado limpo, deduplicado e padronizado. Gold oferece tabelas de negócio, agregadas e prontas para dashboards e modelos, muitas vezes em Star Schema, com fatos e dimensões.',
        'Os compartimentos estanques salvam o navio: se uma regra de transformação estiver errada, o Gold é reconstruído a partir do Silver, e o Silver a partir do Bronze. Nenhum dado se perde nas profundezas.',
      ],
      keyIdea: 'Lake guarda tudo barato; Warehouse serve consultas rápidas; Medallion separa bruto, limpo e pronto.',
      concepts: ['Data Lake vs Data Warehouse', 'Lakehouse (Delta/Iceberg)', 'Arquitetura Medallion', 'Star Schema: fatos e dimensões'],
      code: {
        language: 'python',
        filename: 'medallion.py',
        label: 'PySpark · Bronze → Silver → Gold',
        explanation:
          'Lê o Bronze, padroniza e deduplica no Silver e agrega métricas diárias no Gold. As tabelas usam Delta Lake, que adiciona transações ACID ao Data Lake.',
        source: `from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("medallion").getOrCreate()

# BRONZE: bruto, exatamente como chegou
bronze = spark.read.format("delta").load("s3://lake/bronze/pedidos")

# SILVER: limpo, tipado e sem duplicatas
silver = (
    bronze
    .withColumn("valor_total", F.col("valor_total").cast("decimal(12,2)"))
    .withColumn("data", F.to_date("criado_em"))
    .filter(F.col("pedido_id").isNotNull())
    .dropDuplicates(["pedido_id"])
)
silver.write.format("delta").mode("overwrite").save("s3://lake/silver/pedidos")

# GOLD: pronto para o negócio (fato diário de vendas)
gold = (
    silver.groupBy("data", "loja_id")
    .agg(
        F.count("pedido_id").alias("qtd_pedidos"),
        F.sum("valor_total").alias("receita"),
        F.avg("valor_total").alias("ticket_medio"),
    )
)
gold.write.format("delta").mode("overwrite").partitionBy("data") \\
    .save("s3://lake/gold/fato_vendas_diarias")`,
      },
      system: {
        title: 'Lakehouse de uma rede varejista',
        context: 'Cada camada é um compartimento estanque.',
        nodes: [
          { id: 'fontes', label: 'PDVs e e-commerce', icon: '🏬', x: 10, y: 50, detail: 'Vendas de 300 lojas físicas e do site.' },
          { id: 'bronze', label: 'Bronze', icon: '🥉', x: 34, y: 50, detail: 'Arquivos brutos em Delta, append-only, com histórico completo.' },
          { id: 'silver', label: 'Silver', icon: '🥈', x: 58, y: 50, detail: 'Pedidos limpos, clientes deduplicados, produtos padronizados.' },
          { id: 'gold', label: 'Gold', icon: '🥇', x: 82, y: 26, detail: 'fato_vendas_diarias, dim_loja, dim_produto: Star Schema.' },
          { id: 'bi', label: 'BI e ML', icon: '📊', x: 82, y: 76, detail: 'Power BI lê o Gold; cientistas usam o Silver para features.' },
        ],
        edges: [['fontes', 'bronze'], ['bronze', 'silver'], ['silver', 'gold'], ['silver', 'bi'], ['gold', 'bi']],
        caseStudy:
          'Uma rede varejista mantinha um Data Lake “pântano”, sem organização, e um warehouse caro e rígido. Ao adotar o Lakehouse com Medallion, passou a ter um único armazenamento barato, tabelas Delta com time travel para auditoria e camadas Gold em Star Schema para o BI, reduzindo custos e retrabalho.',
      },
      game: {
        type: 'sort',
        title: 'Pressurize os compartimentos',
        prompt: 'Leve cada carga para a camada certa da arquitetura Medallion.',
        buckets: [
          { id: 'bronze', label: 'Bronze', icon: '🥉' },
          { id: 'silver', label: 'Silver', icon: '🥈' },
          { id: 'gold', label: 'Gold', icon: '🥇' },
        ],
        items: [
          { label: 'JSON cru vindo da API, com duplicatas', bucket: 'bronze', why: 'Bruto e imutável: Bronze.' },
          { label: 'Clientes deduplicados com CPF validado', bucket: 'silver', why: 'Limpo e padronizado: Silver.' },
          { label: 'Receita mensal por região para a diretoria', bucket: 'gold', why: 'Agregado de negócio: Gold.' },
          { label: 'Dump diário do banco de pedidos', bucket: 'bronze', why: 'Cópia fiel da fonte: Bronze.' },
          { label: 'Datas convertidas para o tipo timestamp', bucket: 'silver', why: 'Tipagem e padronização: Silver.' },
          { label: 'Tabela fato de vendas com dimensões', bucket: 'gold', why: 'Modelo dimensional pronto para BI: Gold.' },
        ],
        success: 'Todos os compartimentos estão estanques. O casco aguenta qualquer profundidade!',
      },
      references: [drive.planoIA, drive.literatura, drive.apostilaBD, ext.kimball, ext.delta, ext.fde],
    },
    {
      id: 'eng-4',
      number: 4,
      title: 'A Manutenção do Casco',
      topic: 'Orquestração e Qualidade de Dados',
      metaphor: 'A rotina da tripulação e a inspeção do casco = DAGs no Airflow e testes de qualidade',
      epigraph: {
        text: 'A cada imersão, a tripulação verificava o casco de aço: uma única fissura, àquela pressão, seria fatal.',
        source: 'Inspirado em Vinte Mil Léguas Submarinas, Parte II',
      },
      story: [
        'No Nautilus, nada acontece fora de ordem. Primeiro se fecham as escotilhas, depois se enchem os reservatórios e só então o submarino mergulha. Se uma etapa falha, as seguintes esperam. A tripulação segue uma coreografia precisa, com ou sem o capitão no convés.',
        'Na engenharia, essa coreografia é a orquestração. Um DAG (grafo acíclico direcionado) descreve tarefas e dependências: extrair, depois validar, depois transformar, depois publicar. Ferramentas como Apache Airflow agendam execuções, refazem tentativas (retries) quando uma API oscila, enviam alertas e guardam o histórico de cada viagem.',
        'Mas de nada adianta uma rotina perfeita com um casco rachado. A qualidade de dados é a inspeção: colunas obrigatórias não podem vir vazias, valores precisam estar em faixas plausíveis, chaves devem ser únicas, datas não podem estar no futuro. Bibliotecas como Great Expectations transformam essas regras em contratos de dados executáveis.',
        'A regra de ouro é barrar na entrada. Um teste que falha deve interromper o DAG antes que o dado corrompido chegue ao painel da diretoria, porque, na pressão das profundezas, uma pequena fissura vira um naufrágio.',
      ],
      keyIdea: 'Orquestração garante ordem e resiliência; qualidade de dados barra o que está corrompido antes de servir.',
      concepts: ['DAGs e dependências', 'Apache Airflow: agendamento, retries e alertas', 'Data Contracts', 'Great Expectations e testes de dados'],
      code: {
        language: 'python',
        filename: 'dags/nautilus_pipeline.py',
        label: 'Python · Airflow DAG + Great Expectations',
        explanation:
          'DAG diário com retentativas automáticas. A tarefa de validação usa Great Expectations e, se alguma expectativa falhar, levanta exceção e impede a transformação.',
        source: `from datetime import datetime, timedelta
from airflow.decorators import dag, task
import great_expectations as gx
import pandas as pd

@dag(
    schedule="@daily",
    start_date=datetime(2026, 1, 1),
    catchup=False,
    default_args={"retries": 3, "retry_delay": timedelta(minutes=5)},
    tags=["nautilus"],
)
def nautilus_pipeline():

    @task
    def extrair() -> str:
        return "datalake/landing/atendimentos/latest.parquet"

    @task
    def validar(caminho: str) -> str:
        df = pd.read_parquet(caminho)
        ctx = gx.get_context()
        batch = ctx.data_sources.pandas_default.read_dataframe(df)
        regras = [
            gx.expectations.ExpectColumnValuesToNotBeNull(column="cpf_hash"),
            gx.expectations.ExpectColumnValuesToBeUnique(column="atendimento_id"),
            gx.expectations.ExpectColumnValuesToBeBetween(
                column="idade", min_value=0, max_value=120),
        ]
        falhas = [r for r in regras if not batch.validate(r).success]
        if falhas:
            raise ValueError(f"Fissura no casco: {len(falhas)} regra(s) falharam")
        return caminho

    @task
    def transformar(caminho: str) -> None:
        print(f"Transformando {caminho} para a camada silver…")

    transformar(validar(extrair()))

nautilus_pipeline()`,
      },
      system: {
        title: 'Pipeline de saúde pública com portão de qualidade',
        context: 'O DAG para se o casco tiver fissuras.',
        nodes: [
          { id: 'sensor', label: 'Sensor de arquivo', icon: '⏱️', x: 10, y: 50, detail: 'Espera o arquivo diário (ex.: base do SIM) chegar ao bucket.' },
          { id: 'extract', label: 'Extrair', icon: '📥', x: 30, y: 50, detail: 'Copia e converte o CSV para Parquet.' },
          { id: 'gx', label: 'Validar (GX)', icon: '🛡️', x: 52, y: 50, detail: 'Nulos, unicidade, faixas e datas. Falhou? O DAG para e alerta.' },
          { id: 'alerta', label: 'Alerta', icon: '🚨', x: 52, y: 86, detail: 'Mensagem no Slack/e-mail com o relatório de validação.' },
          { id: 'dbt', label: 'dbt run', icon: '🔧', x: 74, y: 30, detail: 'Transforma e testa os modelos silver/gold.' },
          { id: 'painel', label: 'Painel', icon: '📊', x: 90, y: 64, detail: 'Dashboard da secretaria atualizado só com dados aprovados.' },
        ],
        edges: [['sensor', 'extract'], ['extract', 'gx'], ['gx', 'dbt'], ['gx', 'alerta'], ['dbt', 'painel']],
        caseStudy:
          'Uma secretaria de saúde processa diariamente registros de mortalidade. Antes do portão de qualidade, um arquivo com datas invertidas chegou a dobrar artificialmente um indicador no painel. Com Great Expectations no DAG, o arquivo defeituoso é barrado, a equipe recebe um alerta e o painel continua mostrando apenas dados confiáveis.',
      },
      game: {
        type: 'sort',
        title: 'Inspeção do casco',
        prompt: 'Registros estão chegando ao Nautilus. Aprove os íntegros e barre os que trariam fissuras ao casco.',
        buckets: [
          { id: 'ok', label: 'Aprovar', icon: '✅' },
          { id: 'barrar', label: 'Barrar', icon: '⛔' },
        ],
        items: [
          { label: 'id=101 · idade=34 · data=2026-03-02', bucket: 'ok', why: 'Todos os campos válidos.' },
          { label: 'id=102 · idade=-5 · data=2026-03-02', bucket: 'barrar', why: 'Idade negativa viola a faixa 0–120.' },
          { label: 'id=103 · idade=51 · data=2031-01-01', bucket: 'barrar', why: 'Data no futuro.' },
          { label: 'id=101 · idade=34 · data=2026-03-02 (de novo)', bucket: 'barrar', why: 'Chave duplicada.' },
          { label: 'id=104 · idade=72 · data=2026-03-01', bucket: 'ok', why: 'Registro íntegro.' },
          { label: 'id=null · idade=29 · data=2026-03-02', bucket: 'barrar', why: 'Chave obrigatória nula.' },
        ],
        success: 'Casco inspecionado: nenhuma fissura passou. Pode mergulhar!',
      },
      references: [drive.planoIA, drive.planoPython, ext.airflow, ext.gx, ext.fde, ext.verne],
    },
    {
      id: 'eng-5',
      number: 5,
      title: 'Correntes e Marés',
      topic: 'Streaming vs Batch',
      metaphor: 'Marés (ciclos programados) e correntes (fluxo contínuo) = processamento em lote e em streaming',
      epigraph: {
        text: 'Nemo conhecia as grandes correntes do oceano e as usava como estradas, poupando a energia do Nautilus.',
        source: 'Inspirado em Vinte Mil Léguas Submarinas, Parte II',
      },
      story: [
        'Há dois ritmos no oceano. As marés sobem e descem em ciclos previsíveis; as correntes, como a do Golfo, fluem sem parar. Nemo planejava a viagem respeitando os dois.',
        'O processamento em lote (batch) é a maré: acumulamos dados por um período e processamos tudo de uma vez, como o fechamento contábil noturno ou o relatório semanal. É simples, barato e fácil de reprocessar. O streaming é a corrente: cada evento é processado segundos após acontecer, como detectar fraude num cartão, monitorar sensores IoT de uma cidade inteligente ou atualizar o estoque em tempo real.',
        'No streaming, o coração é um log de mensagens durável, como Apache Kafka ou Google Pub/Sub: produtores escrevem em tópicos, consumidores leem no próprio ritmo e nada se perde se alguém parar por um instante. Motores como Spark Structured Streaming agregam os eventos em janelas de tempo e lidam com dados atrasados usando watermarks.',
        'Escolher entre maré e corrente é uma questão de latência necessária versus custo e complexidade. Muitos sistemas usam os dois: corrente para o alerta imediato, maré para a visão consolidada e auditável.',
      ],
      keyIdea: 'Batch processa acumulado (simples, barato); streaming processa contínuo (baixa latência, mais complexo).',
      concepts: ['Batch vs streaming', 'Kafka: tópicos, produtores e consumidores', 'Janelas de tempo e watermarks', 'Latência vs custo'],
      code: {
        language: 'python',
        filename: 'corrente_sensores.py',
        label: 'PySpark · Structured Streaming + Kafka',
        explanation:
          'Consome eventos de sensores de um tópico Kafka, agrega a média por sensor em janelas de 1 minuto, tolera dados com até 2 minutos de atraso e grava micro-lotes no Data Lake.',
        source: `from pyspark.sql import SparkSession, functions as F
from pyspark.sql.types import StructType, StringType, DoubleType, TimestampType

spark = SparkSession.builder.appName("correntes").getOrCreate()

schema = (StructType()
    .add("sensor_id", StringType())
    .add("temperatura", DoubleType())
    .add("ts", TimestampType()))

eventos = (
    spark.readStream.format("kafka")
    .option("kafka.bootstrap.servers", "kafka:9092")
    .option("subscribe", "sensores.cidade")
    .load()
    .select(F.from_json(F.col("value").cast("string"), schema).alias("e"))
    .select("e.*")
)

media_por_minuto = (
    eventos
    .withWatermark("ts", "2 minutes")          # tolera eventos atrasados
    .groupBy(F.window("ts", "1 minute"), "sensor_id")
    .agg(F.avg("temperatura").alias("temp_media"))
)

(media_por_minuto.writeStream
    .format("delta")
    .outputMode("append")
    .option("checkpointLocation", "s3://lake/_checkpoints/sensores")
    .start("s3://lake/silver/sensores_1min")
    .awaitTermination())`,
      },
      system: {
        title: 'Cidade inteligente: corrente e maré juntas',
        context: 'Arquitetura Lambda simplificada.',
        nodes: [
          { id: 'iot', label: 'Sensores IoT', icon: '📡', x: 10, y: 50, detail: 'Catracas, semáforos e sensores de enchente enviando eventos.' },
          { id: 'kafka', label: 'Kafka', icon: '🌊', x: 32, y: 50, detail: 'Log durável: tópicos particionados com retenção de 7 dias.' },
          { id: 'stream', label: 'Spark Streaming', icon: '⚡', x: 58, y: 22, detail: 'Janelas de 1 minuto; dispara alerta se o nível do rio subir rápido.' },
          { id: 'alerta', label: 'Alerta Defesa Civil', icon: '🚨', x: 86, y: 22, detail: 'Latência de segundos.' },
          { id: 'batch', label: 'Job batch noturno', icon: '🌙', x: 58, y: 78, detail: 'Consolida o dia, recalcula indicadores e corrige atrasos.' },
          { id: 'dw', label: 'Warehouse', icon: '🏛️', x: 86, y: 78, detail: 'Histórico confiável para planejamento urbano.' },
        ],
        edges: [['iot', 'kafka'], ['kafka', 'stream'], ['stream', 'alerta'], ['kafka', 'batch'], ['batch', 'dw']],
        caseStudy:
          'Uma prefeitura monitora rios com sensores. A corrente (streaming) detecta em segundos uma subida anormal e aciona a Defesa Civil. A maré (batch noturno) consolida as leituras, corrige eventos atrasados e alimenta o planejamento de obras de drenagem.',
      },
      game: {
        type: 'budget',
        title: 'Navegue pela corrente',
        prompt: 'Monte um pipeline de detecção de fraude que responda em até 1 segundo e não perca nenhum evento se um consumidor cair.',
        slaMs: 1000,
        stages: [
          {
            name: 'Captura',
            options: [
              { label: 'Evento via SDK no app', ms: 50, note: 'Push imediato.' },
              { label: 'Export CSV diário', ms: 86_400_000, note: 'Maré: chega no dia seguinte.' },
            ],
          },
          {
            name: 'Transporte',
            options: [
              { label: 'Kafka (log durável)', ms: 30, durable: true, note: 'Replica e retém eventos.' },
              { label: 'Chamada HTTP direta', ms: 20, note: 'Rápida, mas perde eventos se o consumidor cair.' },
              { label: 'E-mail com anexo', ms: 600_000, note: 'Lento e frágil.' },
            ],
          },
          {
            name: 'Processamento',
            options: [
              { label: 'Spark Streaming (janela 1s)', ms: 600, note: 'Micro-lotes de baixa latência.' },
              { label: 'Job batch de hora em hora', ms: 3_600_000, note: 'Ótimo para relatório, ruim para fraude.' },
            ],
          },
          {
            name: 'Ação',
            options: [
              { label: 'Bloqueio automático via API', ms: 120, note: 'Responde na hora.' },
              { label: 'Planilha para revisão manual', ms: 7_200_000, note: 'Humano revisa depois.' },
            ],
          },
        ],
        success: 'Corrente dominada! A fraude é bloqueada em menos de um segundo, sem perder eventos.',
      },
      references: [drive.planoIA, drive.planoPython, ext.kafka, ext.sparkSS, ext.ddia, ext.verne],
    },
  ],
}
