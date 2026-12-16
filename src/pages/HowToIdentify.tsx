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

export default function HowToIdentify() {
  return (
    <div className="page guide-section">
      <span className="eyebrow">Educação</span>
      <h1>Como identificar uma cobra?</h1>
      <p>
        Este guia ajuda a identificar as serpentes causadoras de acidentes ofídicos no estado da
        Paraíba e foi pensado para profissionais de saúde, como médicos e enfermeiros, e para a
        população em geral, principalmente na área rural. A primeira pergunta a responder é: como
        saber se uma cobra é peçonhenta?
      </p>
      <p>
        Na Paraíba existem 71 espécies de serpentes, mas só 15 oferecem risco de acidente para
        pessoas e animais domésticos. Dessas, 8 têm importância médica por poderem causar acidentes
        graves: 5 da família Viperidae (cascavel, jararacas e surucucu) e 3 corais verdadeiras
        (Elapidae). As outras 7 são da família Dipsadidae.
      </p>

      <div className="banner banner-warn">
        <AlertTriangle size={16} style={{ verticalAlign: '-3px', marginRight: '0.3rem' }} />A regra
        principal para evitar acidentes é considerar toda serpente como peçonhenta, evitando o
        contato e o manuseio do animal.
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

      <Figure
        src="/identificacao/corais-comparacao-cabecas.jpg"
        alt="Vistas dorsal, lateral e ventral da cabeça e do início do corpo das três corais verdadeiras"
        caption={`Comparação entre as cabeças e o padrão de cor das corais verdadeiras da Paraíba. Vistas dorsal, lateral e ventral: A e B, Micrurus potyguara; C e D, M. ibiboboca; E e F, M. bonita. ${CREDIT}`}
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
        Na Paraíba, as três falsas corais (gênero Oxyrhopus) podem ser confundidas com as três
        corais verdadeiras (gênero Micrurus), por apresentarem cores semelhantes: vermelho, branco e
        preto. A cabeça das verdadeiras é robusta e larga, com focinho curto e olhos bem pequenos. A
        das falsas é alongada, menos larga, e os olhos são relativamente grandes. Ambas têm tríades,
        mas só nas verdadeiras elas são bem organizadas e circundam todo o corpo, de forma contínua,
        do dorso ao ventre. Nas falsas os anéis são desorganizados e não chegam ao ventre, que é
        completamente branco (imaculado).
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
      <p>Vista geral de exemplares vivos dos dois gêneros:</p>
      <div className="figure-pair">
        <Figure
          src="/identificacao/coral-x-falsa-vivas-a.jpg"
          alt="Exemplar vivo de Micrurus bonita"
          caption="A: Micrurus bonita, a coral verdadeira mais comum do estado."
        />
        <Figure
          src="/identificacao/coral-x-falsa-vivas-b.jpg"
          alt="Exemplar vivo de Oxyrhopus trigeminus"
          caption="B: Oxyrhopus trigeminus, a falsa coral mais comum do estado. Fotos: Gentil Filho."
        />
      </div>
      <p>
        A falsa coral do litoral (<em>O. guibei</em>) tem exceção: o ventre é manchado de preto e
        vermelho, e não branco. Veja as três no catálogo.
      </p>

      <h2>Resumo</h2>
      <p>
        Se a serpente tem fosseta loreal, ou anéis vermelho, preto e branco que se estendem do dorso
        até o ventre, trata-se certamente de uma espécie peçonhenta. Recomenda-se cautela.
      </p>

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
