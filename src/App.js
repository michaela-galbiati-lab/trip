import MobileNav from './MobileNav';
import React, { useEffect, useRef, useState } from 'react';
import './App.css';

import sp from './media/sp.webp';
import niteroi from './media/niteroi.webp';
import hero from './media/hero.webp';
import amparo from './media/amparo.webp';
import curitiba from './media/curitiba.webp';

const media = {
 sp:{src:sp,alt:'Cães em um triciclo no Parque Ibirapuera, São Paulo',caption:'São Paulo · Parque Ibirapuera (2016)',author:'Ronit Bhattacharjee / Slyronit',url:'https://commons.wikimedia.org/wiki/File:Dogs_riding_a_tricycle_at_Ibirapuera_Park,_Sao_Paulo.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
 niteroi:{src:niteroi,alt:'Cão acompanhado por um homem junto à orla de Niterói',caption:'Niterói · registro histórico à beira-mar (2011); não indica permissão atual de acesso à areia',author:'Adam Jones, Ph.D.',url:'https://commons.wikimedia.org/wiki/File:Man_and_Dog_-_Beach_at_Niteroi_-_Rio_de_Janeiro_-_Brazil.jpg',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
 amparo:{src:amparo,alt:'Casal passeando com cão no Parque Linear de Amparo à noite',caption:'Amparo · Parque Linear Águas do Camanducaia (2010)',author:'Cesar José Bonjuani Pagan',url:'https://commons.wikimedia.org/wiki/File:Parque_Linear_Amparo_(escultura).jpg',license:'Domínio público',licenseUrl:'https://commons.wikimedia.org/wiki/File:Parque_Linear_Amparo_(escultura).jpg'},
 curitiba:{src:curitiba,alt:'Espelhos d’água e arquitetura do Parque Tanguá, Curitiba',caption:'Curitiba · Parque Tanguá (2007) — fotografia do destino',author:'KikoCorreia',url:'https://commons.wikimedia.org/wiki/File:ParqueTanguaCuritibaFontesuperior.jpg',license:'CC BY-SA 2.5 BR',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.5/br/'},
 hero:{src:hero,alt:'Farinha, cão vira-lata numa praça da cidade de São Paulo',caption:'Farinha em São Paulo (2019)',author:'Marco Silveira',url:'https://commons.wikimedia.org/wiki/File:Farinha,_a_vira-lata.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
};
const trips = [
 {id:'serra',title:'São Paulo, parques e cidade',region:'São Paulo · SP',style:'Urbano',icon:'sp',description:'Um fim de semana entre parques, áreas verdes e cafés com área externa a confirmar.',nights:2,stay:180,daily:65,transport:240,source:'https://prefeitura.sp.gov.br/web/meio_ambiente/w/noticias/352585',tip:'O portal municipal lista o espaço dedicado aos cães no Ibirapuera. Confira as regras com a administração antes da visita.',days:[['Chegada e Vila Mariana','Combine check-in, confirmação do hotel sobre porte e quantidade de cães e caminhada tranquila pelo bairro.'],['Ibirapuera e cachorródromo','Consulte a área canina e suas regras. Planeje trechos curtos, com pausas e opção de voltar ao hotel. Confirme cafés com área externa que recebam seu pet.'],['Retorno','Passeio curto antes de sair, confira os itens do pet e as paradas de volta.']]},
 {id:'litoral',title:'Niterói, orla e paisagens',region:'Niterói · RJ',style:'Litoral',icon:'niteroi',description:'Vista da baía, passeios no calçadão e roteiros culturais adaptados a quem viaja com cão.',nights:3,stay:220,daily:80,transport:320,source:'https://visit.niteroi.br/praia-de-icarai/',tip:'Planeje somente o calçadão e demais áreas autorizadas. A legislação municipal consultada restringe animais na areia, salvo cães-guia; confirme a norma vigente antes de viajar.',policy:'https://www.urbanismo.niteroi.rj.gov.br/anexos/Leis/Lei%20Ordin%C3%A1ria%202624%202008%20de%20Niter%C3%B3i%20RJ.pdf#page=25',days:[['Chegada em Icaraí','Acomode-se e confirme uma caminhada curta no calçadão com guia. Evite areia e ambientes que não aceitem cães.'],['Icaraí e Pedra de Itapuca','Explore o entorno pelo calçadão. Confirme acesso a cada área; reserve uma opção de descanso no fim do dia.'],['São Francisco e Charitas','Faça um passeio de contemplação pela orla pública, conforme regras locais, e confirme restaurante com área externa antes de sair.'],['Retorno','Separe a bagagem e planeje paradas no trajeto.']]},
 {id:'interior',title:'Amparo, interior paulista',region:'Amparo · SP',style:'Interior',icon:'amparo',description:'Centro histórico, rio Camanducaia e um plano flexível de passeio ao ar livre.',nights:1,stay:130,daily:50,transport:160,source:'https://www.amparo.sp.gov.br/noticias/ponte-vecchio-em-amparo-sera-inaugurada-e-prefeitura-convida-populacao-para-acompanhar-esse-marco-historico/',tip:'A prefeitura confirma o Parque Linear junto ao centro histórico. Verifique presencialmente ou com a administração quais áreas permitem cães e em quais condições.',days:[['Centro histórico e Parque Linear','Passeie no entorno da Ponte Vecchio e pelo Parque Linear apenas nos acessos autorizados. Combine hospedagem e locais de alimentação antes de sair.'],['Café e retorno','Separe uma manhã livre para encontrar uma área externa autorizada; reveja condições do trajeto e volte cedo.']]},
 {id:'curitiba',title:'Curitiba, natureza urbana',region:'Curitiba · PR',style:'Natureza',icon:'curitiba',description:'Parques urbanos, vista panorâmica e alternativas em caso de chuva.',nights:2,stay:210,daily:90,transport:300,source:'https://locais.curitiba.pr.gov.br/parque-municipal-tangua/1552/',tip:'O Tanguá tem mirantes, jardins e lagos. Não presumimos acesso canino em nenhuma área: confirme a regra e prefira apenas trechos permitidos.',days:[['Chegada e pausa','Escolha hospedagem que confirme as necessidades do seu cão e ajuste o passeio ao tempo disponível.'],['Parque Tanguá','Consulte o parque sobre circulação de animais; se o acesso não for permitido, escolha uma praça pública autorizada. Planeje passeio em horários e trechos compatíveis com as regras.'],['Plano de chuva e retorno','Troque o passeio por atividade de interior confirmada ou descanso na hospedagem, sem depender de ingresso antecipado.']]}
];

const checklist = [
  'Confirmar diretamente as regras do local para animais',
  'Planejar os trajetos e as paradas da viagem',
  'Organizar os itens habituais do pet',
  'Conferir documentos e exigências atuais com as fontes responsáveis',
  'Separar os contatos importantes para a viagem',
  'Revisar o orçamento e os planos alternativos',
];
const fields = [
  { key: 'pets', label: 'Quantidade de pets', min: 1, max: 6, step: 1 },
  { key: 'petFee', label: 'Taxa pet por noite (R$)', min: 0, max: 100000, step: 1 },
  { key: 'reserve', label: 'Reserva para imprevistos (R$)', min: 0, max: 100000, step: 1 },
  { key: 'nights', label: 'Noites', min: 1, max: 30, step: 1 },
  { key: 'stay', label: 'Hospedagem por noite (R$)', min: 0, max: 100000, step: 1 },
  { key: 'daily', label: 'Despesas por dia (R$)', min: 0, max: 100000, step: 1 },
  { key: 'transport', label: 'Transporte total (R$)', min: 0, max: 100000, step: 1 },
];
const nav = [['/', 'Início'], ['/roteiros', 'Roteiros'], ['/comparar', 'Comparar'], ['/orcamento', 'Orçamento'], ['/checklist', 'Checklist'], ['/sobre', 'Sobre']];
const currency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const initialBudget = (trip) => Object.fromEntries(fields.map(({ key }) => [key, String(trip[key] ?? (key === 'pets' ? 1 : 0))]));
const validBudget = (budget) => fields.every(({ key, min, max }) => budget[key] !== '' && Number.isInteger(Number(budget[key])) && Number(budget[key]) >= min && Number(budget[key]) <= max);
const exampleTotal = (trip) => trip.nights * trip.stay + (trip.nights + 1) * trip.daily + trip.transport;

function readRoute() {
  const hash = window.location.hash.slice(1);
  if (!hash) return '/';
  return hash.startsWith('/') ? hash.replace(/\/+$/, '') || '/' : '/pagina-nao-encontrada';
}
const href = (path) => '#' + path;
const routeTitle = (path, detail) => detail ? detail.title : ({
  '/': 'Planejamento de viagens com pet', '/roteiros': 'Roteiros ilustrativos', '/comparar': 'Comparar roteiros',
  '/orcamento': 'Orçamento de viagem', '/checklist': 'Checklist de preparação', '/sobre': 'Sobre o projeto',
}[path] || 'Página não encontrada');

function Landscape({ trip }) {
  return <Photo photo={media[trip.icon]}/>;
}

function Photo({photo,large=false}) {
  return <figure className={large ? 'hero-photo' : 'landscape photo'}><img src={photo.src} alt={photo.alt} loading={large ? 'eager' : 'lazy'}/><figcaption>{photo.caption} · <a href={photo.url} target="_blank" rel="noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a> · WebP redimensionado</figcaption></figure>;
}

function Notice() {
  return <aside className="notice"><strong>Planejamento demonstrativo.</strong><p>Os destinos e fotografias são reais. Os roteiros sugeridos e valores iniciais são simulações, não ofertas ou estimativas atuais. Confira diretamente as regras, disponibilidade e custos reais antes de viajar. Esta interface não faz reservas, não solicita dados pessoais nem fornece orientação veterinária.</p></aside>;
}

function PageIntro({ number, title, children }) {
  return <div className="page-intro"><p className="eyebrow">{number}</p><h1>{title}</h1>{children}</div>;
}

function Home({ trip, checked, count }) {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">PROJETO DE PORTFÓLIO / VIAGENS COM PET</p>
        <h1>Novos caminhos.<br/><em>Juntos.</em></h1>
        <p>Seu melhor amigo também merece novas histórias. Conheça cidades brasileiras, compare ideias de viagem e organize tudo antes de partir.</p>
        <a className="button" href={href('/roteiros')}>Explorar roteiros</a>
      </div>
      <Photo photo={media.hero} large/>
    </section>
    <div className="perks"><span>🐾 4 cidades reais</span><span>☀️ Roteiros flexíveis</span><span>✦ Simule seu orçamento</span><span>♡ Viaje com seu pet</span></div>
    <section className="section destination-preview"><p className="eyebrow">INSPIRAÇÃO PARA A PRÓXIMA VIAGEM</p><h2>Escolha seu próximo destino.</h2><div className="cards">{trips.map(item=><article className="card" key={item.id}><Landscape trip={item}/><div className="card-copy"><p className="tag">{item.region}</p><h3>{item.title}</h3><p>{item.nights} noite(s) · {item.style}</p><a className="button" href={href('/roteiros/'+item.id)}>Descobrir roteiro →</a></div></article>)}</div></section><Notice/>
    <section className="section">
      <p className="eyebrow">COMECE A EXPLORAR</p><h2>Sua viagem, em etapas.</h2>
      <div className="links-grid">
        <a className="link-card" href={href('/roteiros')}><span>01 / DESCOBRIR</span><h3>Roteiros ilustrativos</h3><p>Conheça quatro cidades e escolha uma ideia para sua viagem.</p></a>
        <a className="link-card" href={href('/comparar')}><span>02 / COMPARAR</span><h3>Lista de comparação</h3><p>{count} cenários selecionados para comparar.</p></a>
        <a className="link-card" href={href('/orcamento')}><span>03 / SIMULAR</span><h3>Meu orçamento</h3><p>Roteiro atual: {trip.title}.</p></a>
        <a className="link-card" href={href('/checklist')}><span>04 / ORGANIZAR</span><h3>Checklist</h3><p>{checked.length} de {checklist.length} itens concluídos nesta sessão.</p></a>
      </div>
    </section>
  </>;
}

function RoutesPage({ chosen, shortlist, toggleShortlist, selectTrip }) {
  return <section className="section">
    <PageIntro number="01 / DESTINOS" title="Roteiros ilustrativos"><p>Quatro cidades brasileiras reais, com diferentes ritmos e roteiros sugeridos. Abra os detalhes de cada um, escolha o roteiro do orçamento ou marque cenários para comparar.</p></PageIntro>
    <div className="page-actions"><a className="button" href={href('/comparar')}>Comparar ({shortlist.length})</a><a className="secondary" href={href('/orcamento')}>Abrir orçamento</a></div>
    <div className="cards">
      {trips.map(item => (
        <article className={`card ${chosen === item.id ? 'selected' : ''}`} key={item.id}>
          <Landscape trip={item}/>
          <div className="card-copy"><p className="tag">{item.region} · {item.style}</p><h3>{item.title}</h3><p>{item.description}</p><p className="info">{item.nights} {item.nights === 1 ? 'noite' : 'noites'} · {item.days.length} dias sugeridos</p>
            <a className="detail-link" href={href('/roteiros/' + item.id)}>Ver roteiro: {item.title}</a>
            <button type="button" className="secondary" aria-pressed={chosen === item.id} aria-label={`${chosen === item.id ? 'Selecionado' : 'Selecionar roteiro'}: ${item.title}`} onClick={() => selectTrip(item)}>{chosen === item.id ? 'Selecionado' : 'Selecionar roteiro'}</button>
            <label className="shortlist-check"><input type="checkbox" checked={shortlist.includes(item.id)} onChange={() => toggleShortlist(item.id)}/> Comparar {item.title}</label>
          </div>
        </article>
      ))}
    </div>
  </section>;
}

function Detail({ trip, chosen, shortlist, toggleShortlist, selectTrip }) {
  return <section className="section">
    <a className="back-link" href={href('/roteiros')}>Voltar aos roteiros</a>
    <div className="detail-hero">
      <div><PageIntro number="01 / DETALHE DO ROTEIRO" title={trip.title}><p>{trip.description}</p></PageIntro><p className="tag">{trip.region} · {trip.style} · {trip.nights} {trip.nights === 1 ? 'noite' : 'noites'}</p>
        <div className="page-actions"><button type="button" className="button" onClick={() => selectTrip(trip)} aria-pressed={chosen === trip.id}>{chosen === trip.id ? 'Selecionado no orçamento' : 'Usar roteiro no orçamento'}</button><a className="secondary" href={href('/orcamento')}>Abrir orçamento</a></div>
        <label className="shortlist-check"><input type="checkbox" checked={shortlist.includes(trip.id)} onChange={() => toggleShortlist(trip.id)}/> Comparar {trip.title}</label>
      </div>
      <Landscape trip={trip}/>
    </div>
    <div className="callout"><strong>Viajar com responsabilidade</strong><p>{trip.tip}</p><a href={trip.source} target="_blank" rel="noreferrer">Consultar fonte oficial do destino ↗</a>{trip.policy && <p><a href={trip.policy} target="_blank" rel="noreferrer">Consultar legislação municipal ↗</a></p>}</div><section className="day-section"><p className="eyebrow">ROTEIRO SUGERIDO</p><h2>Um exemplo de dia a dia</h2><p className="muted">A ordem das atividades é simulada. Confirme a política vigente de cada local, o transporte e a previsão do tempo.</p>
      <ol className="days">{trip.days.map(([label, description], index) => <li key={label}><span>Dia {index + 1}</span><div><h3>{label}</h3><p>{description}</p></div></li>)}</ol>
    </section>
    <div className="callout"><strong>Estimativa de demonstração: {currency(exampleTotal(trip))}</strong><p>Esses valores são fictícios. Você pode alterá-los no orçamento e conferir a preparação no checklist.</p><a href={href('/checklist')}>Abrir checklist</a></div>
  </section>;
}

function Compare({ shortlist, toggleShortlist, selectTrip }) {
  const selected = trips.filter(item => shortlist.includes(item.id));
  return <section className="section">
    <PageIntro number="02 / COMPARAÇÃO" title="Comparar roteiros"><p>Compare duração, estilo e valores fictícios dos cenários escolhidos. Marque ou desmarque os roteiros para ajustar sua lista.</p></PageIntro>
    <fieldset className="compare-options"><legend>Cenários para comparar</legend>{trips.map(item => <label className="shortlist-check" key={item.id}><input type="checkbox" checked={shortlist.includes(item.id)} onChange={() => toggleShortlist(item.id)}/> {item.title}</label>)}</fieldset>
    <p role="status" aria-live="polite">{selected.length} {selected.length === 1 ? 'roteiro selecionado' : 'roteiros selecionados'}.</p>
    {selected.length ? <div className="cards compare-grid">{selected.map(item => <article className="card" key={item.id}><Landscape trip={item}/><div className="card-copy"><h3>{item.title}</h3><dl className="compare-values"><div><dt>Estilo</dt><dd>{item.style}</dd></div><div><dt>Duração</dt><dd>{item.nights} noites / {item.days.length} dias</dd></div><div><dt>Hospedagem/noite</dt><dd>{currency(item.stay)}</dd></div><div><dt>Despesas/dia</dt><dd>{currency(item.daily)}</dd></div><div><dt>Transporte</dt><dd>{currency(item.transport)}</dd></div><div><dt>Total fictício</dt><dd>{currency(exampleTotal(item))}</dd></div></dl><a href={href('/roteiros/' + item.id)} className="detail-link">Ver detalhes: {item.title}</a><a className="secondary" href={href('/orcamento')} onClick={() => selectTrip(item)}>Usar no orçamento: {item.title}</a></div></article>)}</div> : <div className="callout"><h2>Nenhum roteiro selecionado</h2><p>Escolha ao menos um cenário para visualizar a comparação.</p><a href={href('/roteiros')}>Ver todos os roteiros</a></div>}
    <p className="muted">Os totais demonstrativos incluem hospedagem, despesas de um dia a mais que o número de noites e transporte. Não são cotações atuais.</p>
  </section>;
}

function Budget({ trip, budget, setBudget }) {
  const valid = validBudget(budget);
  const stayTotal = Number(budget.nights) * Number(budget.stay);
  const dailyTotal = (Number(budget.nights) + 1) * Number(budget.daily);
  const petTotal = Number(budget.pets) * Number(budget.nights) * Number(budget.petFee);
  const total = stayTotal + dailyTotal + Number(budget.transport) + petTotal + Number(budget.reserve);
  function exportPlan() {
    if (!valid) return;
    const text = ['PATAS PELO BRASIL — PLANO SIMULADO',trip.title, ...fields.map(field=>field.label + ': ' + budget[field.key]), 'Total fictício: ' + currency(total), 'Confira políticas e valores reais antes de viajar.',trip.source].join('\n');
    const url = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a'); link.href=url; link.download='patas-roteiro.txt'; document.body.appendChild(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),0);
  }
  return <section className="section">
    <PageIntro number="03 / SIMULADOR" title="Orçamento de viagem"><p>Roteiro selecionado: <strong>{trip.title}</strong>. Ajuste as despesas, taxas por pet/noite e sua reserva para imprevistos; os valores são ilustrativos.</p></PageIntro>
    <div className="planner">
      <div><h2>Personalize os valores</h2><p>Escolha uma situação para começar, depois ajuste suas despesas.</p><div className="scenario-options"><button type="button" className="secondary" onClick={()=>setBudget(previous=>({...previous,pets:"1",petFee:"0",reserve:"100"}))}>🐕 Hotel sem taxa pet</button><button type="button" className="secondary" onClick={()=>setBudget(previous=>({...previous,pets:"2",petFee:"50",reserve:"150"}))}>🐕🐕 Dois pets com taxa</button><button type="button" className="secondary" onClick={()=>setBudget(previous=>({...previous,pets:"1",petFee:"35",reserve:"300"}))}>☔ Plano com folga</button></div><div className="fields">{fields.map(({ key, label, min, max, step }) => <label key={key} htmlFor={key}>{label}<input id={key} type="number" inputMode="numeric" min={min} max={max} step={step} required value={budget[key]} onChange={event => setBudget(previous => ({ ...previous, [key]: event.target.value }))}/></label>)}</div>
        <button type="button" className="secondary" onClick={() => setBudget(initialBudget(trip))}>Restaurar valores de exemplo</button>
      </div>
      <div className="total" aria-live="polite"><span>ESTIMATIVA FICTÍCIA</span>
        {valid ? <><strong className="amount">{currency(total)}</strong><dl><div><dt>Hospedagem</dt><dd>{currency(stayTotal)}</dd></div><div><dt>Despesas ({Number(budget.nights) + 1} dias)</dt><dd>{currency(dailyTotal)}</dd></div><div><dt>Transporte</dt><dd>{currency(Number(budget.transport))}</dd></div><div><dt>Taxas pet ({budget.pets} pet(s))</dt><dd>{currency(petTotal)}</dd></div><div><dt>Imprevistos</dt><dd>{currency(Number(budget.reserve))}</dd></div></dl><p>Outros custos não estão incluídos. Considera uma diária de despesas a mais que o número de noites.</p><button type="button" className="secondary" onClick={exportPlan}>Baixar meu plano TXT ↓</button></> : <p className="error" role="status">Informe noites entre 1 e 30, pets entre 1 e 6 e despesas inteiras entre R$ 0 e R$ 100.000.</p>}
      </div>
    </div>
    <div className="page-actions"><a className="secondary" href={href('/roteiros')}>Trocar roteiro</a><a className="button" href={href('/checklist')}>Continuar para checklist</a></div>
  </section>;
}

function Checklist({ checked, toggleItem, reset }) {
  return <section className="section">
    <PageIntro number="04 / PREPARAÇÃO" title="Checklist de preparação"><p>Uma lista de organização genérica. As marcações ficam apenas nesta página, sem armazenamento persistente.</p></PageIntro>
    <div className="checklist"><div><h2>Acompanhe seu progresso</h2><label className="progress-label" htmlFor="progress">{checked.length} de {checklist.length} itens concluídos</label><progress id="progress" value={checked.length} max={checklist.length}/><p className="muted">Você pode retornar ao orçamento ou comparar outros cenários sem perder estas marcações durante a navegação.</p><a className="secondary" href={href('/orcamento')}>Voltar ao orçamento</a></div>
      <div className="checklist-items">{checklist.map((item, index) => <label className="check-item" key={item}><input type="checkbox" checked={checked.includes(index)} onChange={() => toggleItem(index)}/><span>{item}</span></label>)}<button className="secondary" type="button" onClick={reset}>Reiniciar planejamento</button></div>
    </div>
  </section>;
}

function About() {
  return <section className="section">
    <PageIntro number="05 / PROJETO" title="Sobre o Patas pelo Brasil"><p>Projeto pessoal de portfólio de Michaela Galbiati, inspirado no blog original sobre viagens com pets. Esta versão explora uma experiência interativa de planejamento, sem comercializar viagens.</p></PageIntro>
    <div className="about-grid"><article className="callout"><h2>O que a demonstração oferece</h2><p>Roteiros ilustrativos, comparação de cenários, um orçamento editável e checklist. Cada etapa tem navegação própria e funciona em uma única sessão.</p></article><article className="callout"><h2>O que a demonstração não faz</h2><p>Não confirma regras ou preços atuais, não realiza reservas, não solicita dados pessoais e não fornece orientação veterinária. Cidades, locais e créditos são reais; itinerários e preços são simulados.</p></article><article className="callout"><h2>Uma experiência local</h2><p>O estado de planejamento permanece ao navegar entre os caminhos. Recarregar a página inicia uma nova sessão. Não há API, armazenamento persistente ou requisições a serviços externos.</p></article></div>
    <section className="section credits"><h2>Fotografias reais e créditos</h2><p>Todas as fotografias foram convertidas para WebP e redimensionadas, quando necessário. A licença de cada imagem permanece a indicada junto à fotografia; as cenas históricas não confirmam regras atuais de acesso de cães.</p><div className="cards">{Object.entries(media).map(([key,photo])=><Photo key={key} photo={photo}/>)}</div></section><a className="button" href={href('/roteiros')}>Explorar roteiros</a>
  </section>;
}

function NotFound() {
  return <section className="section"><PageIntro number="404 / NAVEGAÇÃO" title="Página não encontrada"><p>Este caminho não corresponde a uma página ou roteiro disponível.</p></PageIntro><a className="button" href={href('/')}>Voltar ao início</a><a className="secondary" href={href('/roteiros')}>Ver roteiros</a></section>;
}

function App() {
  const [path, setPath] = useState(readRoute);
  const [chosen, setChosen] = useState(trips[0].id);
  const [budget, setBudget] = useState(initialBudget(trips[0]));
  const [checked, setChecked] = useState([]);
  const [shortlist, setShortlist] = useState(trips.map(item => item.id));
  const mainRef = useRef(null);
  const previousPath = useRef(null);
  const trip = trips.find(item => item.id === chosen);
  const detail = trips.find(item => path === '/roteiros/' + item.id);

  useEffect(() => {
    const onHashChange = () => setPath(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  useEffect(() => {
    document.title = routeTitle(path, detail) + ' | Patas pelo Brasil';
    if (previousPath.current !== null && previousPath.current !== path) {
      mainRef.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    previousPath.current = path;
  }, [path, detail]);

  function selectTrip(item) {
    if (chosen !== item.id) {
      setChosen(item.id);
      setBudget(initialBudget(item));
    }
  }
  function toggleShortlist(id) {
    setShortlist(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
  }
  function toggleItem(index) {
    setChecked(previous => previous.includes(index) ? previous.filter(item => item !== index) : [...previous, index]);
  }
  function reset() {
    setChosen(trips[0].id);
    setBudget(initialBudget(trips[0]));
    setChecked([]);
    setShortlist(trips.map(item => item.id));
  }

  let content;
  if (path === '/') content = <Home trip={trip} checked={checked} count={shortlist.length}/>;
  else if (path === '/roteiros') content = <RoutesPage chosen={chosen} shortlist={shortlist} toggleShortlist={toggleShortlist} selectTrip={selectTrip}/>;
  else if (detail) content = <Detail trip={detail} chosen={chosen} shortlist={shortlist} toggleShortlist={toggleShortlist} selectTrip={selectTrip}/>;
  else if (path === '/comparar') content = <Compare shortlist={shortlist} toggleShortlist={toggleShortlist} selectTrip={selectTrip}/>;
  else if (path === '/orcamento') content = <Budget trip={trip} budget={budget} setBudget={setBudget}/>;
  else if (path === '/checklist') content = <Checklist checked={checked} toggleItem={toggleItem} reset={reset}/>;
  else if (path === '/sobre') content = <About/>;
  else content = <NotFound/>;

  return <div className="site">
    <button className="skip" type="button" onClick={() => mainRef.current?.focus()}>Pular para o conteúdo</button>
    <header className="header">
      <a className="brand" href={href('/')}><span className="brand-mark" aria-hidden="true">P</span> Patas <em>pelo Brasil</em></a>
      <MobileNav label="Navegação principal">{nav.map(([url, label]) => <a key={url} href={href(url)} aria-current={(path === url || (url === '/roteiros' && detail)) ? 'page' : undefined}>{label}</a>)}</MobileNav>
    </header>
    <main ref={mainRef} id="conteudo" tabIndex={-1}>{content}{path !== '/' && <Notice/>}</main>
    <footer><strong>Patas pelo Brasil</strong><span>Projeto conceitual de portfólio · Michaela Galbiati</span><a href={href('/')}>Voltar ao início</a></footer>
  </div>;
}

export default App;
