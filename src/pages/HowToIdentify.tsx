import { Link } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'

interface FigureProps {
  src: string
  alt: string
  caption: string
}

function Figure({ src, alt, caption }: FigureProps) {
  return (
    <figure className="figure">
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

const CREDIT = 'Desenho: Washington L. S. Vieira.'

const OTHER_CLUES = [
  {
    title: 'Coloração e padrões',
    text: 'Cores e padrões variam dentro da mesma espécie e mudam com a idade. Use-os apenas para comparar com o catálogo, nunca como único critério.',
  },
  {
    title: 'Comportamento',
    text: 'Postura defensiva, imobilidade, fuga ou som de chocalho indicam o risco imediato, mais do que a espécie em si.',
  },
  {
    title: 'Ambiente e localização',
    text: 'Caatinga, Mata Atlântica, área urbana ou plantação ajudam a restringir as espécies prováveis. Consulte no catálogo onde cada uma já foi registrada na Paraíba.',
  },
]

export default function HowToIdentify() {
  return (
    <div className="page guide-section">
      <span className="eyebrow">Educação</span>
      <h1>Como identificar uma cobra?</h1>
      <p>
        Na Paraíba existem 71 espécies de serpentes, mas só 15 oferecem risco de acidente para
        pessoas e animais domésticos. Dessas, 8 têm importância médica por poderem causar acidentes
        graves: 5 da família Viperidae (cascavel, jararacas e surucucu) e 3 corais verdadeiras
        (Elapidae). As outras 7 são da família Dipsadidae.
      </p>

      <div className="banner banner-warn">
        <AlertTriangle size={16} style={{ verticalAlign: '-3px', marginRight: '0.3rem' }} />A regra
        principal para evitar acidentes é considerar toda serpente como peçonhenta e manter
        distância. Em caso de dúvida, não manipule o animal: a identificação oficial é feita por um
        especialista.
      </div>

      <h2>Fosseta loreal: sinal das Viperidae</h2>
      <p>
        Cascavel, jararacas e surucucu têm a fosseta loreal, um orifício entre o olho e a narina que
        capta o calor das presas (por isso são chamadas de “cobra de quatro ventas”). Se a serpente
        tem fosseta loreal, é uma Viperidae, com potencial de acidente grave.
      </p>
      <Figure
        src="/identificacao/cabeca-viperidae.jpg"
        alt="Desenho da cabeça de uma jararaca com as narinas, a fosseta loreal e os olhos indicados"
        caption={`Cabeça de jararaca: as setas indicam narina, fosseta loreal e olho. ${CREDIT}`}
      />

      <h2>Corais verdadeiras: anéis que dão a volta no corpo</h2>
      <p>
        As corais verdadeiras não têm fosseta loreal. A cabeça é robusta, com olhos pequenos, e os
        anéis vermelho, preto e branco circundam o corpo todo, do dorso ao ventre. Qualquer serpente
        com esse padrão deve ser tratada como potencialmente perigosa.
      </p>
      <Figure
        src="/identificacao/cabeca-coral.jpg"
        alt="Desenho da cabeça de uma coral verdadeira com o padrão branco, preto e vermelho"
        caption={`Cabeça de coral verdadeira (Elapidae). ${CREDIT}`}
      />

      <h2>Dipsadidae: só um especialista confirma</h2>
      <p>
        As outras 7 espécies de risco têm a cabeça com escamas grandes e de tamanhos diferentes e
        nenhuma característica específica que as identifique como peçonhentas. A identificação deve
        ser feita por um especialista, para evitar tratamento inadequado ou desnecessário.
      </p>
      <Figure
        src="/identificacao/cabeca-dipsadidae.jpg"
        alt="Desenho da cabeça de uma cobra-verde, da família Dipsadidae"
        caption={`Cabeça de cobra-verde (Philodryas olfersii). ${CREDIT}`}
      />

      <h2>A cauda ajuda, mesmo com o animal mutilado</h2>
      <p>
        Entre as Viperidae, a cauda diferencia os gêneros: as jararacas (Bothrops) têm escamas
        finamente divididas; a surucucu (Lachesis) tem também um espinho na ponta; a cascavel
        (Crotalus) tem o chocalho.
      </p>
      <Figure
        src="/identificacao/caudas-viperidae.jpg"
        alt="Desenho das caudas de jararaca, surucucu e cascavel"
        caption={`Caudas: Bothrops (esquerda), Lachesis (centro) e Crotalus (direita). ${CREDIT}`}
      />

      <h2>Coral verdadeira ou falsa coral?</h2>
      <p>
        Na Paraíba, três falsas corais (gênero Oxyrhopus) podem ser confundidas com as três corais
        verdadeiras (gênero Micrurus). A cabeça das verdadeiras é larga, com focinho curto e olhos
        pequenos, e os anéis são bem organizados e chegam ao ventre. Nas falsas, a cabeça é
        alongada, os olhos são grandes e os anéis são irregulares e não chegam ao ventre, que
        costuma ser branco.
      </p>
      <div className="figure-pair">
        <Figure
          src="/identificacao/coral-x-falsa-cabecas-a.jpg"
          alt="Cabeça de coral verdadeira, robusta, com focinho curto"
          caption="A: coral verdadeira."
        />
        <Figure
          src="/identificacao/coral-x-falsa-cabecas-b.jpg"
          alt="Cabeça de falsa coral, alongada, com olhos grandes"
          caption={`B: falsa coral. ${CREDIT}`}
        />
      </div>
      <div className="figure-pair">
        <Figure
          src="/identificacao/coral-x-falsa-corpo-a.jpg"
          alt="Corpo de coral verdadeira com anéis que chegam ao ventre"
          caption="A: coral verdadeira (M. potyguara), anéis também no ventre."
        />
        <Figure
          src="/identificacao/coral-x-falsa-corpo-b.jpg"
          alt="Corpo de falsa coral com ventre branco"
          caption="B: falsa coral (O. trigeminus), ventre branco."
        />
      </div>
      <p>
        A falsa coral do litoral (<em>O. guibei</em>) tem exceção: o ventre é manchado de preto e
        vermelho, e não branco. Veja as três no catálogo.
      </p>

      <h2>Outras pistas</h2>
      <div style={{ display: 'grid', gap: '0.7rem', margin: '0.6rem 0 1.2rem' }}>
        {OTHER_CLUES.map((c) => (
          <div className="card" key={c.title}>
            <h3>{c.title}</h3>
            <p style={{ margin: 0, fontSize: '0.88rem' }}>{c.text}</p>
          </div>
        ))}
      </div>

      <Link to="/explorar" className="btn btn-primary">
        Consultar o catálogo de espécies
      </Link>
      <div style={{ height: '0.6rem' }} />
      <Link to="/o-que-fazer" className="btn btn-outline">
        O que fazer ao ver uma cobra?
      </Link>
    </div>
  )
}
