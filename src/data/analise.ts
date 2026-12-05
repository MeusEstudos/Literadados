import type { Book } from '../types'
import principe from '../assets/art/principe.webp'
import farol from '../assets/art/farol.webp'
import { drive, ext } from './references'

export const analise: Book = {
  id: 'analise',
  order: 3,
  area: 'Análise de Dados',
  role: 'O Intérprete',
  classic: 'O Pequeno Príncipe',
  author: 'Antoine de Saint-Exupéry',
  year: 1943,
  tagline: 'Traduz dados em histórias e decisões estratégicas.',
  analogy: '“O essencial é invisível aos olhos” — busca o significado e o contexto por trás dos números.',
  focus:
    'Criar dashboards e relatórios visuais. Comunica os achados de forma clara para orientar a tomada de decisão.',
  quote: '“Só se vê bem com o coração. O essencial é invisível aos olhos.” — A Raposa',
  icon: 'chart',
  cover: principe,
  art: farol,
  theme: { primary: '#c0652f', deep: '#1f2a4d', accent: '#f5c542', glow: '#f2a65a', ribbon: '#f6d29a' },
  chapters: [
    {
      id: 'ana-1',
      number: 1,
      title: 'A Rosa e as Estrelas',
      topic: 'KPIs e Métricas que Importam',
      metaphor: 'Cativar a rosa vs contar estrelas como o Homem de Negócios = KPIs acionáveis vs métricas de vaidade',
      epigraph: {
        text: '“Quinhentos e um milhões, seiscentos e vinte e dois mil, setecentos e trinta e um. Eu sou um homem sério, eu sou exato!”',
        source: 'O Homem de Negócios, O Pequeno Príncipe, cap. 13',
      },
      story: [
        'No quarto asteroide, o Pequeno Príncipe encontra o Homem de Negócios, ocupadíssimo contando estrelas. Ele as possui, anota o total num papel e guarda na gaveta. “E para que te serve possuir as estrelas?”, pergunta o príncipe. O homem não sabe responder.',
        'Muitos painéis corporativos estão cheios de estrelas contadas: visualizações de página, seguidores, downloads totais. São métricas de vaidade: sobem sempre, impressionam e não mudam nenhuma decisão. O Pequeno Príncipe, ao contrário, cuida de uma única rosa: rega, protege do vento, conhece cada espinho. A rosa é o KPI que importa.',
        'Um bom KPI está ligado a um objetivo, é acionável (se ele piorar, sei o que fazer), comparável no tempo e, de preferência, uma taxa ou razão: retenção em 30 dias, taxa de conversão, custo de aquisição (CAC), tempo médio de atendimento, NPS. A “Métrica Norte” (North Star) é a rosa principal: a que melhor representa o valor entregue ao cliente.',
        'Antes de criar um painel, pergunte como o príncipe: “Para que serve este número? Que decisão ele muda?”. Se ninguém souber responder, é só mais uma estrela na gaveta.',
      ],
      keyIdea: 'KPI bom é ligado a objetivo, acionável e comparável. Métrica de vaidade só cresce e não muda decisões.',
      concepts: ['KPI vs métrica de vaidade', 'Métrica Norte (North Star)', 'Taxas e razões vs totais', 'Retenção, conversão e CAC'],
      code: {
        language: 'sql',
        filename: 'kpi_retencao.sql',
        label: 'SQL · retenção por coorte',
        explanation:
          'Calcula a retenção em 30 dias por coorte mensal de cadastro: a proporção de usuários que voltaram a comprar entre 1 e 30 dias depois do cadastro. É uma rosa, não uma estrela.',
        source: `-- Retenção D30 por coorte: quantos voltaram depois de cativados?
with coortes as (
    select
        usuario_id,
        date_trunc('month', cadastrado_em) as coorte,
        cadastrado_em
    from usuarios
),
retorno as (
    select distinct c.usuario_id
    from coortes c
    join pedidos p
      on p.usuario_id = c.usuario_id
     and p.criado_em >  c.cadastrado_em + interval '1 day'
     and p.criado_em <= c.cadastrado_em + interval '30 days'
)
select
    c.coorte,
    count(*)                                   as novos_usuarios,
    count(r.usuario_id)                        as retidos_d30,
    round(100.0 * count(r.usuario_id) / count(*), 1) as retencao_d30_pct
from coortes c
left join retorno r on r.usuario_id = c.usuario_id
group by c.coorte
order by c.coorte;`,
      },
      system: {
        title: 'Árvore de KPIs de um app de delivery',
        context: 'A Métrica Norte se desdobra em rosas menores.',
        nodes: [
          { id: 'norte', label: 'Pedidos entregues/semana', icon: '🌹', x: 50, y: 12, detail: 'Métrica Norte: valor entregue ao cliente e ao restaurante.' },
          { id: 'ativos', label: 'Usuários ativos', icon: '👥', x: 18, y: 50, detail: 'Retenção D30 e reativação, não cadastros totais.' },
          { id: 'freq', label: 'Frequência', icon: '🔁', x: 50, y: 50, detail: 'Pedidos por usuário ativo por semana.' },
          { id: 'sucesso', label: 'Entregas no prazo', icon: '⏱️', x: 82, y: 50, detail: '% de pedidos entregues dentro do tempo prometido.' },
          { id: 'vaidade', label: 'Downloads totais', icon: '⭐', x: 26, y: 86, detail: 'Métrica de vaidade: sobe sempre e não diz se alguém usa o app.' },
          { id: 'cac', label: 'CAC e LTV', icon: '💸', x: 74, y: 86, detail: 'Custo para conquistar vs valor ao longo da vida do cliente.' },
        ],
        edges: [['ativos', 'norte'], ['freq', 'norte'], ['sucesso', 'norte'], ['cac', 'ativos']],
        caseStudy:
          'Um app de delivery comemorava 10 milhões de downloads enquanto os pedidos caíam. Ao trocar o painel de estrelas por uma árvore de KPIs, com pedidos entregues por semana no topo, descobriu que a retenção D30 de novos usuários era de só 12% e concentrou esforços no primeiro pedido, que era onde a rosa murchava.',
      },
      game: {
        type: 'sort',
        title: 'Rosas ou estrelas?',
        prompt: 'Ajude o Pequeno Príncipe a separar o que merece ser cativado do que só seria contado e guardado na gaveta.',
        buckets: [
          { id: 'rosa', label: 'KPI (rosa)', icon: '🌹' },
          { id: 'estrela', label: 'Vaidade (estrela)', icon: '⭐' },
        ],
        items: [
          { label: 'Retenção de clientes em 30 dias', bucket: 'rosa', why: 'Taxa acionável ligada ao valor entregue.' },
          { label: 'Total acumulado de downloads', bucket: 'estrela', why: 'Só cresce; não diz se alguém usa.' },
          { label: 'Taxa de conversão do checkout', bucket: 'rosa', why: 'Se cair, sei onde investigar.' },
          { label: 'Número de seguidores', bucket: 'estrela', why: 'Impressiona, mas não muda decisões.' },
          { label: 'Custo de aquisição por cliente (CAC)', bucket: 'rosa', why: 'Orienta investimento em marketing.' },
          { label: 'Page views da home', bucket: 'estrela', why: 'Volume sem contexto de objetivo.' },
        ],
        success: 'Você cativou as métricas certas. Elas agora são únicas no mundo para você.',
      },
      references: [drive.roadmap, drive.sql, ext.leanAnalytics, ext.few, ext.exupery],
    },
    {
      id: 'ana-2',
      number: 2,
      title: 'Desenhe-me um Carneiro',
      topic: 'Data Storytelling e Visualização',
      metaphor: 'O carneiro dentro da caixa = escolher a forma certa para que o público enxergue a mensagem',
      epigraph: {
        text: '“Isto é a caixa. O carneiro que queres está dentro.”',
        source: 'O aviador, O Pequeno Príncipe, cap. 2',
      },
      story: [
        'O aviador desenha carneiros e o príncipe recusa todos: um está doente, outro tem chifres, outro é velho demais. Impaciente, o aviador desenha uma caixa com furinhos. “É exatamente assim que eu queria!”. O desenho certo não é o mais detalhado; é o que conversa com quem vai olhar.',
        'O Data Storytelling, como ensina Cole Nussbaumer Knaflic, começa pelo contexto: quem é o público, o que ele precisa saber e o que deve fazer depois. Só então escolhemos o visual. Linha para tendência no tempo; barras para comparar categorias; dispersão para relação entre duas variáveis; barras empilhadas para composição ao longo do tempo; mapa de calor para padrões em duas dimensões.',
        'Pizza? Só com poucas fatias e quando a mensagem é “parte de um todo”; nossos olhos comparam mal ângulos. Gráficos 3D, cores demais e legendas distantes são como carneiros com chifres: distraem da mensagem.',
        'Uma boa história com dados tem começo (o contexto), meio (o conflito ou a descoberta) e fim (a recomendação). O título do gráfico deve dizer a conclusão, por exemplo “Cancelamentos dobraram após o reajuste”, e não apenas “Cancelamentos por mês”.',
      ],
      keyIdea: 'Comece pelo público e pela mensagem; escolha o gráfico que torna a mensagem óbvia e use o título para contar a conclusão.',
      concepts: ['Contexto e público', 'Escolha do gráfico certo', 'Título como conclusão', 'Estrutura narrativa: começo, meio e fim'],
      code: {
        language: 'python',
        filename: 'carneiro_na_caixa.py',
        label: 'Python · matplotlib com foco',
        explanation:
          'Gráfico de linha com a série principal destacada, demais séries em cinza, rótulo direto em vez de legenda e título que conta a conclusão.',
        source: `import matplotlib.pyplot as plt
import pandas as pd

df = pd.read_csv("cancelamentos_mensais.csv", parse_dates=["mes"])
fig, ax = plt.subplots(figsize=(8, 4.5))

# Contexto em cinza, mensagem em cor
for plano in ["Básico", "Família"]:
    ax.plot(df["mes"], df[plano], color="#B8B8B8", lw=1.5)
ax.plot(df["mes"], df["Premium"], color="#C0652F", lw=3)

# Rótulo direto no fim da linha, sem legenda distante
ax.annotate("Premium", xy=(df["mes"].iloc[-1], df["Premium"].iloc[-1]),
            xytext=(6, 0), textcoords="offset points",
            color="#C0652F", fontweight="bold", va="center")

# Marca o momento da virada da história
ax.axvline(pd.Timestamp("2026-06-01"), color="#1F2A4D", ls="--", lw=1)
ax.text(pd.Timestamp("2026-06-05"), ax.get_ylim()[1] * 0.95,
        "reajuste de preço", color="#1F2A4D", fontsize=9)

# O título conta a conclusão
ax.set_title("Cancelamentos do Premium dobraram após o reajuste",
             loc="left", fontsize=14, fontweight="bold")
ax.spines[["top", "right"]].set_visible(False)
ax.set_ylabel("cancelamentos")
plt.tight_layout()
plt.savefig("carneiro.png", dpi=200)`,
      },
      system: {
        title: 'Relatório executivo mensal',
        context: 'Do dado à decisão em três atos.',
        nodes: [
          { id: 'publico', label: 'Quem decide?', icon: '🧑‍💼', x: 12, y: 30, detail: 'Diretoria comercial, 5 minutos de atenção.' },
          { id: 'msg', label: 'Grande ideia', icon: '💡', x: 12, y: 74, detail: 'Uma frase: “O reajuste do Premium dobrou cancelamentos; propomos rever o preço”.' },
          { id: 'visual', label: 'Visual certo', icon: '📈', x: 44, y: 50, detail: 'Linha temporal com o Premium destacado e a data do reajuste marcada.' },
          { id: 'narr', label: 'Narrativa', icon: '📖', x: 70, y: 24, detail: 'Contexto → descoberta → recomendação.' },
          { id: 'acao', label: 'Chamada à ação', icon: '✅', x: 88, y: 70, detail: 'Decisão pedida: aprovar teste de preço por 30 dias.' },
        ],
        edges: [['publico', 'visual'], ['msg', 'visual'], ['visual', 'narr'], ['narr', 'acao']],
        caseStudy:
          'Uma empresa de streaming apresentava 40 slides de gráficos à diretoria e saía sem decisões. Ao adotar a estrutura de Knaflic (público, grande ideia, gráfico certo, título com a conclusão), o relatório caiu para três slides e passou a terminar sempre com uma decisão aprovada.',
      },
      game: {
        type: 'chartpick',
        title: 'Desenhe o carneiro certo',
        prompt: 'Para cada pedido do Pequeno Príncipe, escolha o desenho (gráfico) que mostra melhor a resposta.',
        questions: [
          {
            q: 'Como evoluiu a receita mês a mês nos últimos 2 anos?',
            options: ['pizza', 'linha', 'dispersao', 'mapa-calor'],
            answer: 'linha',
            why: 'Tendência no tempo pede linha.',
          },
          {
            q: 'Qual das 6 regiões vendeu mais neste trimestre?',
            options: ['barras', 'linha', 'pizza', 'dispersao'],
            answer: 'barras',
            why: 'Comparar categorias: barras ordenadas.',
          },
          {
            q: 'Existe relação entre tempo de entrega e nota de satisfação?',
            options: ['barras-empilhadas', 'pizza', 'dispersao', 'linha'],
            answer: 'dispersao',
            why: 'Relação entre duas variáveis numéricas: dispersão.',
          },
          {
            q: 'Em que dia da semana e horário o call center fica mais cheio?',
            options: ['mapa-calor', 'pizza', 'linha', 'barras'],
            answer: 'mapa-calor',
            why: 'Padrão em duas dimensões (dia × hora): mapa de calor.',
          },
        ],
        success: '“É exatamente assim que eu queria!” — disse o Pequeno Príncipe.',
      },
      references: [drive.knaflic, drive.storytellingGraficos, drive.morville, ext.tufte, ext.exupery],
    },
    {
      id: 'ana-3',
      number: 3,
      title: 'O Acendedor de Lampiões',
      topic: 'Dashboards e Redução de Ruído',
      metaphor: 'O lampião que acende e apaga sem descanso = painéis que precisam iluminar só o essencial',
      epigraph: {
        text: '“É a ordem. Bom dia.” E tornou a acender o lampião.',
        source: 'O Acendedor de Lampiões, O Pequeno Príncipe, cap. 14',
      },
      story: [
        'No quinto planeta, o menor de todos, um acendedor de lampiões acende e apaga a luz a cada minuto, porque o planeta gira cada vez mais rápido e a ordem nunca mudou. O príncipe o admira: pelo menos ele cuida de algo além de si mesmo. Mas o trabalho, do jeito que está, não ilumina ninguém.',
        'Muitos dashboards são assim: atualizam sem parar, piscam dezenas de números e ninguém sabe por que existem. Stephen Few define um bom painel como a exibição visual das informações mais importantes, organizada numa única tela para ser monitorada de relance.',
        'Reduzir ruído é a primeira tarefa: remover efeitos 3D, bordas, sombras, linhas de grade pesadas, cores sem significado e legendas redundantes. Edward Tufte chama isso de razão dados-tinta: cada pingo de tinta deve representar dado. A cor vira um holofote, usada só para chamar atenção para o que importa, como o KPI fora da meta.',
        'Um painel executivo responde a uma pergunta de negócio: KPIs principais no topo, com comparação à meta e ao período anterior; tendência logo abaixo; detalhes por filtro. Medidas bem definidas, por exemplo em DAX no Power BI, garantem que todos leiam o mesmo número.',
      ],
      keyIdea: 'Dashboard bom ilumina só o essencial: pouca tinta, cor com propósito, comparação com metas e uma pergunta clara.',
      concepts: ['Princípios de dashboard (Few)', 'Razão dados-tinta (Tufte)', 'Cor como holofote', 'Medidas DAX e comparação com metas'],
      code: {
        language: 'dax',
        filename: 'medidas_painel.dax',
        label: 'DAX · medidas do Power BI',
        explanation:
          'Medidas para o topo do painel: receita, variação contra o mesmo período do ano anterior, atingimento da meta e um indicador de cor que só “acende” quando algo sai do esperado.',
        source: `Receita = SUM ( Vendas[ValorTotal] )

Receita AA =
CALCULATE ( [Receita], SAMEPERIODLASTYEAR ( Calendario[Data] ) )

Var % AA =
DIVIDE ( [Receita] - [Receita AA], [Receita AA] )

Atingimento Meta =
DIVIDE ( [Receita], SUM ( Metas[ValorMeta] ) )

// O lampião só acende quando é preciso olhar
Cor KPI =
VAR a = [Atingimento Meta]
RETURN
    SWITCH (
        TRUE (),
        a < 0.90, "#C0392B",   -- abaixo da meta: holofote vermelho
        a < 1.00, "#F2A65A",   -- atenção
        "#9AA0A6"              -- tudo bem: cinza discreto
    )`,
      },
      system: {
        title: 'Painel executivo de vendas',
        context: 'Layout que responde “estamos no caminho da meta?”.',
        nodes: [
          { id: 'modelo', label: 'Modelo estrela', icon: '⭐', x: 12, y: 50, detail: 'Fato vendas + dimensões calendário, loja, produto (camada Gold).' },
          { id: 'medidas', label: 'Medidas DAX', icon: '🧮', x: 36, y: 50, detail: 'Uma única definição de receita, meta e variação para toda a empresa.' },
          { id: 'kpis', label: 'Faixa de KPIs', icon: '🏮', x: 64, y: 16, detail: '3 a 5 cartões no topo, com meta e período anterior.' },
          { id: 'tend', label: 'Tendência', icon: '📈', x: 64, y: 50, detail: 'Linha mensal com a meta tracejada.' },
          { id: 'det', label: 'Detalhe por filtro', icon: '🔎', x: 64, y: 84, detail: 'Barras por região, com drill-down sob demanda.' },
          { id: 'decisao', label: 'Reunião semanal', icon: '🤝', x: 90, y: 50, detail: 'O painel guia a conversa: só se discute o que está aceso.' },
        ],
        edges: [['modelo', 'medidas'], ['medidas', 'kpis'], ['medidas', 'tend'], ['medidas', 'det'], ['kpis', 'decisao'], ['tend', 'decisao']],
        caseStudy:
          'Uma distribuidora tinha um painel com 32 gráficos coloridos que ninguém consultava. A versão nova tem 4 KPIs com meta, uma tendência e um detalhe por região. Tudo cinza, exceto o que está fora da meta. A reunião semanal caiu de 2 horas para 30 minutos.',
      },
      game: {
        type: 'declutter',
        title: 'Apague os lampiões inúteis',
        prompt: 'A pergunta do negócio é: “Em que mês as vendas ficaram abaixo da meta?”. Desligue tudo o que é ruído e mantenha o que ajuda a responder.',
        question: 'Em que mês as vendas ficaram abaixo da meta?',
        items: [
          { id: '3d', label: 'Efeito 3D nas barras', clutter: true, why: 'Distorce a leitura dos valores.' },
          { id: 'grade', label: 'Linhas de grade pesadas', clutter: true, why: 'Competem com os dados.' },
          { id: 'arco', label: 'Uma cor diferente por mês', clutter: true, why: 'Cor sem significado confunde.' },
          { id: 'legenda', label: 'Legenda repetindo os meses', clutter: true, why: 'Redundante com o eixo.' },
          { id: 'meta', label: 'Linha da meta', clutter: false, why: 'Essencial para responder à pergunta.' },
          { id: 'destaque', label: 'Destaque no mês abaixo da meta', clutter: false, why: 'A cor vira holofote.' },
          { id: 'titulo', label: 'Título com a conclusão', clutter: false, why: 'Conta a história de relance.' },
        ],
        success: 'Agora o lampião ilumina só o que importa. O acendedor finalmente pode descansar!',
      },
      references: [drive.storytellingGraficos, drive.knaflic, drive.morville, ext.few, ext.tufte, ext.exupery],
    },
    {
      id: 'ana-4',
      number: 4,
      title: 'Os Baobás',
      topic: 'Análise de Causa Raiz',
      metaphor: 'Arrancar os brotos de baobá antes que rachem o planeta = tratar a causa, não o sintoma',
      epigraph: {
        text: '“Os baobás, antes de crescer, começam pequenos.”',
        source: 'O Pequeno Príncipe, cap. 5',
      },
      story: [
        'Todas as manhãs, o Pequeno Príncipe arranca os brotos de baobá do seu asteroide. Se esperar, as raízes perfuram o planeta e o fazem em pedaços. Não adianta podar os galhos: é preciso arrancar pela raiz enquanto ainda é cedo.',
        'Na análise de dados, um KPI que piora é o galho visível. A análise de causa raiz procura o broto. Os 5 Porquês, criados na Toyota, perguntam “por quê?” sucessivamente até chegar a uma causa sobre a qual se pode agir. O Diagrama de Ishikawa (espinha de peixe) organiza hipóteses por categoria: pessoas, processo, tecnologia, dados, ambiente.',
        'Os dados ajudam a confirmar ou descartar cada hipótese: quebrar o indicador por dimensões (região, canal, produto, versão do app), comparar antes e depois e procurar onde a variação se concentra. Se as vendas caíram 8% e 90% da queda está num único canal, o broto está ali.',
        'Cuidado com o atalho mais perigoso: correlação não é causalidade. Duas curvas que sobem juntas podem ter uma terceira causa escondida. Confirme com experimentos ou com evidências do processo.',
      ],
      keyIdea: 'Trate a causa, não o sintoma: decomponha o indicador, pergunte “por quê?” até chegar à raiz e valide com dados.',
      concepts: ['5 Porquês', 'Diagrama de Ishikawa', 'Decomposição (drill-down) do KPI', 'Correlação vs causalidade'],
      code: {
        language: 'python',
        filename: 'cacando_baobas.py',
        label: 'Python · decomposição da variação',
        explanation:
          'Compara dois períodos e calcula quanto cada canal e versão do app contribuiu para a queda total do indicador, mostrando onde o broto está concentrado.',
        source: `import pandas as pd

df = pd.read_csv("pedidos_diarios.csv", parse_dates=["data"])
df["periodo"] = df["data"].dt.to_period("M").astype(str)

antes, depois = "2026-09", "2026-10"

def contribuicao(dim: str) -> pd.DataFrame:
    t = (df[df["periodo"].isin([antes, depois])]
         .pivot_table(index=dim, columns="periodo",
                      values="pedidos", aggfunc="sum", fill_value=0))
    t["variacao"] = t[depois] - t[antes]
    queda_total = t["variacao"].sum()
    t["%_da_queda"] = (100 * t["variacao"] / queda_total).round(1)
    return t.sort_values("variacao")

print(contribuicao("canal"))        # 1º porquê: onde caiu?
print(contribuicao("versao_app"))   # 2º porquê: em qual versão?

# Hipótese: a versão 5.2 quebrou o checkout no Android
android = df[(df["canal"] == "app_android") & (df["periodo"] == depois)]
print(android.groupby("versao_app")["taxa_erro_checkout"].mean())`,
      },
      system: {
        title: 'Investigação de queda de pedidos',
        context: 'Cada porquê desce um nível até a raiz.',
        nodes: [
          { id: 'sintoma', label: 'Pedidos −8%', icon: '📉', x: 50, y: 10, detail: 'O galho visível: queda no painel semanal.' },
          { id: 'canal', label: '90% no app Android', icon: '📱', x: 50, y: 32, detail: 'Decompondo por canal, a queda se concentra no Android.' },
          { id: 'versao', label: 'Só na versão 5.2', icon: '🏷️', x: 50, y: 54, detail: 'Outras versões estão estáveis.' },
          { id: 'erro', label: 'Erro no checkout', icon: '🐞', x: 50, y: 76, detail: 'Taxa de erro de pagamento subiu de 1% para 14%.' },
          { id: 'raiz', label: 'SDK de pagamento', icon: '🌱', x: 50, y: 94, detail: 'Raiz: atualização do SDK sem teste em Android 12. Ação: rollback + teste automatizado.' },
        ],
        edges: [['sintoma', 'canal'], ['canal', 'versao'], ['versao', 'erro'], ['erro', 'raiz']],
        caseStudy:
          'A diretoria queria uma campanha de marketing para recuperar os pedidos. A análise de causa raiz mostrou que o problema não era demanda, e sim um erro técnico numa versão do app. Um rollback resolveu em um dia o que uma campanha cara não resolveria.',
      },
      game: {
        type: 'sequence',
        title: 'Arranque o baobá pela raiz',
        prompt: 'As vendas caíram. Ordene os “porquês” do sintoma até a raiz. Cuidado com os palpites sem evidência!',
        steps: [
          'As vendas caíram 8% em outubro',
          'Porque os pedidos do app Android despencaram',
          'Porque o checkout da versão 5.2 apresenta erro',
          'Porque o novo SDK de pagamento falha no Android 12',
          'Porque não há teste automatizado nesse dispositivo',
        ],
        decoys: ['Porque os clientes ficaram tristes', 'Porque é culpa da concorrência'],
        success: 'Broto arrancado! O asteroide B-612 está a salvo.',
      },
      references: [drive.roadmap, drive.dadosAbertos, ext.ohno, ext.leanAnalytics, ext.exupery],
    },
    {
      id: 'ana-5',
      number: 5,
      title: 'O Segredo da Raposa',
      topic: 'Tomada de Decisão Orientada a Dados',
      metaphor: 'Cativar com paciência, um pouco mais perto a cada dia = decidir com evidências e experimentos',
      epigraph: {
        text: '“Tu te tornas eternamente responsável por aquilo que cativas.”',
        source: 'A Raposa, O Pequeno Príncipe, cap. 21',
      },
      story: [
        'A Raposa ensina ao príncipe que cativar exige paciência e ritos: sentar-se um pouco mais perto a cada dia, sempre à mesma hora, observando. E revela seu segredo: o essencial é invisível aos olhos.',
        'Decidir orientado a dados é cativar a verdade com paciência. Em vez de seguir a opinião de quem fala mais alto, formulamos uma hipótese, definimos a métrica de sucesso antes de olhar os resultados e testamos. O teste A/B é o rito da Raposa: metade dos usuários vê a versão A, metade vê a B, sorteados ao acaso, durante um período definido.',
        'Ao final, perguntamos se a diferença é real ou fruto do acaso. O p-valor e o intervalo de confiança ajudam; o tamanho do efeito e o custo dizem se vale a pena. Uma diferença estatisticamente significativa de 0,1% pode não pagar o esforço; uma melhoria de 3% com intervalo largo pede mais dados.',
        'E o essencial invisível? É o contexto: sazonalidade, efeitos de novidade, segmentos que reagem de forma oposta e consequências éticas da decisão. Os números iluminam o caminho, mas somos nós, como ensina a Raposa, os responsáveis por aquilo que decidimos.',
      ],
      keyIdea: 'Decisão data-driven: hipótese → métrica definida antes → experimento → significância + tamanho do efeito + contexto.',
      concepts: ['Hipóteses e métricas de sucesso', 'Teste A/B', 'p-valor e intervalo de confiança', 'Tamanho do efeito e contexto'],
      code: {
        language: 'python',
        filename: 'rito_da_raposa_ab.py',
        label: 'Python · teste A/B com statsmodels',
        explanation:
          'Compara as taxas de conversão de duas versões com um teste z de proporções e calcula o intervalo de confiança da diferença, para decidir com significância e tamanho do efeito.',
        source: `import numpy as np
from statsmodels.stats.proportion import (
    proportions_ztest, confint_proportions_2indep)

# Rito definido ANTES: métrica = conversão; alfa = 5%; 14 dias
conversoes = np.array([1_380, 1_512])     # A (atual), B (novo checkout)
visitantes = np.array([24_000, 24_100])

taxa_a, taxa_b = conversoes / visitantes
z, p_valor = proportions_ztest(conversoes, visitantes, alternative="two-sided")
ic_baixo, ic_alto = confint_proportions_2indep(
    conversoes[1], visitantes[1], conversoes[0], visitantes[0],
    compare="diff", method="wald")

print(f"A: {taxa_a:.2%} | B: {taxa_b:.2%} | lift: {taxa_b / taxa_a - 1:+.1%}")
print(f"p-valor = {p_valor:.4f}")
print(f"IC 95% da diferença: [{ic_baixo:+.2%}, {ic_alto:+.2%}]")

if p_valor < 0.05 and ic_baixo > 0:
    print("Decisão: adotar B — e monitorar o essencial invisível.")
else:
    print("Decisão: ainda não. Cative por mais tempo (mais dados).")`,
      },
      system: {
        title: 'Plataforma de experimentação',
        context: 'O rito completo de uma decisão.',
        nodes: [
          { id: 'hip', label: 'Hipótese', icon: '🦊', x: 10, y: 50, detail: '“Um checkout em uma página aumenta a conversão.”' },
          { id: 'sorteio', label: 'Sorteio A/B', icon: '🎲', x: 32, y: 50, detail: 'Feature flag divide usuários 50/50 de forma aleatória e estável.' },
          { id: 'a', label: 'Versão A', icon: '🅰️', x: 54, y: 22, detail: 'Checkout atual em 3 passos.' },
          { id: 'b', label: 'Versão B', icon: '🅱️', x: 54, y: 78, detail: 'Checkout novo em uma página.' },
          { id: 'analise', label: 'Análise', icon: '📐', x: 76, y: 50, detail: 'Teste z, intervalo de confiança, segmentos e métricas de proteção.' },
          { id: 'decisao', label: 'Decisão', icon: '🌹', x: 92, y: 50, detail: 'Adotar, iterar ou descartar, registrando o aprendizado.' },
        ],
        edges: [['hip', 'sorteio'], ['sorteio', 'a'], ['sorteio', 'b'], ['a', 'analise'], ['b', 'analise'], ['analise', 'decisao']],
        caseStudy:
          'Uma loja online discutia havia meses qual checkout era melhor. Um teste A/B de 14 dias com 48 mil visitantes mostrou aumento de 9% na conversão com intervalo de confiança inteiramente positivo, e nenhuma piora nas devoluções (métrica de proteção). A decisão saiu em uma reunião.',
      },
      game: {
        type: 'quiz',
        title: 'O rito da Raposa',
        prompt: 'Responda como uma analista que cativa a verdade com paciência.',
        questions: [
          {
            q: 'O teste A/B mostrou B com conversão 5% maior, p-valor = 0,32. O que fazer?',
            options: ['Adotar B imediatamente', 'Concluir que B é pior', 'Não há evidência suficiente: coletar mais dados ou manter A', 'Repetir até dar p < 0,05'],
            answer: 2,
            why: 'p = 0,32 indica que a diferença pode ser acaso. Repetir até dar certo é “p-hacking”.',
          },
          {
            q: 'Quando a métrica de sucesso deve ser definida?',
            options: ['Depois de ver os resultados', 'Antes de iniciar o experimento', 'Só se o resultado for ruim', 'Não precisa definir'],
            answer: 1,
            why: 'Definir antes evita escolher a métrica que “deu certo”.',
          },
          {
            q: 'Sorvete e afogamentos sobem juntos no verão. Conclusão correta?',
            options: ['Sorvete causa afogamentos', 'Há uma causa comum (calor) e correlação não é causalidade', 'Afogamentos causam vendas de sorvete', 'Os dados estão errados'],
            answer: 1,
            why: 'Variável de confusão: o calor aumenta as duas coisas.',
          },
          {
            q: 'B aumentou a conversão com significância, mas dobrou as devoluções. E agora?',
            options: ['Adotar B, a conversão é o que importa', 'Considerar o contexto e as métricas de proteção antes de decidir', 'Ignorar as devoluções', 'Apagar os dados de devolução'],
            answer: 1,
            why: 'O essencial invisível: a decisão precisa considerar o impacto total.',
          },
        ],
        success: '“Adeus”, disse a Raposa. “Eis o meu segredo: só se vê bem com o coração.”',
      },
      references: [drive.roadmap, drive.dadosAbertos, ext.kohavi, ext.leanAnalytics, ext.exupery],
    },
  ],
}
