const plans = [
  {name:'Gratuito',price:'R$ 0',videos:'2 vídeos por dia',detail:'Até 60 em 30 dias'},
  {name:'Essencial',price:'R$ 79',videos:'90 vídeos/mês',detail:'Até 3 por dia'},
  {name:'Criador',price:'R$ 149',videos:'180 vídeos/mês',detail:'Até 6 por dia',popular:true},
  {name:'Pro',price:'R$ 279',videos:'360 vídeos/mês',detail:'Até 12 por dia'},
  {name:'Studio',price:'R$ 499',videos:'700 vídeos/mês',detail:'Até 25 por dia'},
  {name:'Ilimitado',price:'R$ 999',videos:'Uso intensivo',detail:'Até 40 por dia, sujeito a uso justo'}
];
export default function Home() {
 return <main className="wrap">
  <header><div className="brand"><span>✦</span><div><b>VIRAL FACTORY AI</b><small>AI CONTENT STUDIO</small></div></div><a className="login" href="#login">Entrar</a></header>
  <section className="hero"><p className="eyebrow">SUA FÁBRICA DE CONTEÚDO</p><h1>Crie imagens e vídeos que<br/> ajudam a vender.</h1><p>Encontre produtos, crie influencers com identidade consistente e transforme imagens em vídeos para suas redes.</p><div className="actions"><a className="primary" href="#plans">Conhecer planos</a><a className="secondary" href="#features">Conhecer a plataforma</a></div></section>
  <section id="features"><p className="eyebrow">UM ESTÚDIO COMPLETO</p><h2>Tudo em um só lugar</h2><div className="cards">{[['▣','Produtos em alta','Shopee, TikTok Shop e Mercado Livre, conforme dados autorizados.'],['▧','Criação de imagens','Escolha produto, influencer, pose, cenário e formato.'],['▶','Criação de vídeos','Anime imagens com prompts e movimentos naturais.'],['♙','Biblioteca de influencers','Salve referências visuais para reutilizar com consistência.'],['◷','Histórico temporário','Até 10 criações, removidas após 24 horas.'],['◇','Planos para cada criador','Franquias mensais e limites diários transparentes.']].map(x=><article className="card" key={x[1]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></section>
  <section id="plans"><p className="eyebrow">PLANOS MENSAIS</p><h2>Comece grátis. Cresça no seu ritmo.</h2><p className="muted">Valores iniciais sugeridos. Custos e limites devem ser validados antes da venda.</p><div className="plans">{plans.map(p=><article className={'plan '+(p.popular?'popular':'')} key={p.name}>{p.popular&&<b className="tag">MAIS ESCOLHIDO</b>}<h3>{p.name}</h3><strong>{p.price}<small>/mês</small></strong><b>{p.videos}</b><p>{p.detail}</p><button>Selecionar plano</button></article>)}</div><p className="disclaimer">O plano de uso intensivo terá política de uso justo e limites operacionais. Não representa geração tecnicamente ilimitada.</p></section>
  <section id="login" className="loginbox"><h2>Área do cliente</h2><p>O cadastro e login serão ativados com autenticação segura na próxima etapa de integração.</p><button disabled>Entrar / Criar conta — em configuração</button></section>
  <footer>VIRAL FACTORY AI · Crie. Publique. Venda.</footer>
 </main>
}
