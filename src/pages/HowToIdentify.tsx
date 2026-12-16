import { Link } from 'react-router-dom'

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

const IMG = '/identificacao'

/** Conteúdo conforme o guia técnico "É uma Cobra Peçonhenta?". */
export default function HowToIdentify() {
  return (
    <div className="page guide-section">
      <span className="eyebrow">Educação</span>
      <h1>Como identificar uma cobra?</h1>

      <p>
        Este aplicativo tem como objetivo, ajudar na identificação das serpentes causadoras de
        acidentes ofídicos no estado da Paraíba, e foi pensado para ser usado por profissionais da
        área de saúde, como médicos e enfermeiros, assim como pela população em geral, que pode
        estar sujeita ao encontro de serpentes, principalmente na área rural do Estado. Na Paraíba
        existem 71 espécies de serpentes (cobras), porém, apenas 15 espécies apresentam potencial
        risco de acidente ofídico para as pessoas e animais domésticos. Destas 15, apenas 8 são de
        interesse médico por terem potencial para acidentes graves.
      </p>
      <p>
        A primeira pergunta a ser respondida por este aplicativo é: Como saber se uma cobra é
        peçonhenta? Esta resposta é crucial para evitar acidentes ofídicos em qualquer situação.
      </p>
      <p>
        Dentre as 8 espécies que possuem potencial para causar acidentes realmente graves, estão 3
        espécies de Jararacas, uma espécie de cascavel e uma de surucucu, todas elas pertencentes à
        Família Viperidae. Outras 3 espécies são cobras corais verdadeiras, pertencentes à família
        Elapidae.
      </p>
      <p>
        Todas as 5 espécies da família Viperidae mencionadas apresentam uma estrutura chamada
        fosseta loreal, que fica localizada entre o olho e a narina. Trata-se de um orifício
        (buraco) que consegue captar o calor das presas destes animais. Às vezes dando a elas o nome
        de cobra de quatro ventas.
      </p>
      <Figure
        src={`${IMG}/cabeca-viperidae.webp`}
        alt="Desenho da cabeça de uma jararaca com narinas, fosseta loreal e olhos indicados"
        caption="Desenho da cabeça de uma Jararaca (Viperidae), as setas indicam as narinas, a fosseta loreal e os olhos. (Desenho: Washington Vieira)"
      />
      <p>
        Uma vez que a espécie apresentar fosseta loreal, certamente, irá se tratar de uma espécie da
        família Viperidae, com potencial de causar acidentes ofídicos graves.
      </p>
      <p>
        Diferente das serpentes da família Viperidae, as corais verdadeiras, não apresentam fosseta
        loreal. A cabeça das Corais Verdadeiras é robusta, apresentando olhos pequenos e os anéis
        (ou tríades) nas cores vermelho, preto e branco, que se estendem por todo o corpo, desde o
        dorso até o ventre, ou seja, circunda todo o corpo do animal.
      </p>
      <Figure
        src={`${IMG}/cabeca-coral.webp`}
        alt="Desenho da cabeça de uma coral verdadeira"
        caption="Desenho da cabeça de uma coral verdadeira (Elapidae) mostrando o padrão de coloração branco, preto e vermelho. (Desenho: Washington L. S. Vieira)."
      />
      <p>
        Dessa forma, qualquer serpente que apresente o padrão de coloração vermelho, preto e branco,
        deve ser considerada uma espécie potencialmente perigosa. A distinção entre corais
        verdadeiras e falsas, será abordada mais adiante.
      </p>
      <p>
        As outras 7 espécies que podem causar acidentes, são da família Dipsadidae e apresentam a
        cabeça com escamas grandes e de diferentes tamanhos, não havendo nenhuma característica
        específica para sua identificação como cobra peçonhenta.
      </p>
      <Figure
        src={`${IMG}/cabeca-dipsadidae.webp`}
        alt="Desenho da cabeça de uma cobra verde"
        caption="Desenho da cabeça de uma cobra verde da espécie Philodryas olfersii (Dipsadidae). (Desenho: Washington L. S. Vieira)."
      />
      <p>
        Neste caso a identificação deve ser feita por um especialista, para evitar tratamento
        inadequado ou mesmo desnecessário.
      </p>
      <p>
        <strong>Resumindo,</strong> se uma serpente apresentar fosseta loreal, e anéis nas cores
        vermelho, preto e branco, que se estendem do dorso até o ventre, trata-se certamente de uma
        espécie peçonhenta. Recomenda-se cautela e muito cuidado. A regra principal para evitar
        acidentes ofídicos é sempre considerar uma serpente como peçonhenta, dessa forma, evitando
        contato e manuseio com o animal.
      </p>

      <h2>Diferenciação dos gêneros da família Viperidae</h2>
      <p>
        Uma das formas de diferenciar os gêneros da Família Viperidae, na Paraíba, é através das
        diferentes características das caudas. As Cascavéis, Jararacas e Surucucus, apresentam
        caudas diferentes e tal diferenciação pode ser feita com precisão, mesmo em casos onde a
        serpente causadora do acidente tenha sido morta. Neste caso, mesmo que o corpo da serpente
        esteja mutilado (especialmente a região da cabeça), os diferentes tipos de cauda podem
        ajudar a identificar o gênero da espécie.
      </p>
      <Figure
        src={`${IMG}/caudas-viperidae.webp`}
        alt="Desenho das caudas de jararaca, surucucu e cascavel"
        caption="Caudas dos gêneros da família Viperidae. À esquerda cauda do gênero Bothrops (Jararacas), terminando em escamas finamente divididas. Ao centro cauda do gênero Lachesis (Surucucus), com escamas finamente divididas e presença de espinho caudal na extremidade. À direita cauda do gênero Crotalus (Cascavéis) evidenciando a presença de crepitáculo (guizo). (Desenhos: Washington L. S. Vieira)."
      />

      <h2>
        Comparação entre as cabeças e padrão de cor entre as espécies de Corais Verdadeiras
        encontradas na Paraíba
      </h2>
      <Figure
        src={`${IMG}/corais-comparacao-cabecas.webp`}
        alt="Vistas dorsal, lateral e ventral das três corais verdadeiras"
        caption="Vistas dorsal, lateral e ventral das espécies de Corais Verdadeiras. Letra A e B - Micrurus potyguara. Letras C e D - Micrurus ibiboboca. Letras E e F - Micrurus bonita. (Desenhos: Washington L. S. Vieira)"
      />

      <h2>
        Diferenciação entre Corais Verdadeiras (Gênero Micrurus) e Falsas Corais (Gênero Oxyrhopus)
      </h2>
      <p>
        Na Paraíba as três espécies de Falsas Corais (Gênero Oxyrhopus) podem ser confundidas com as
        três espécies de Corais Verdadeiras (Gênero Micrurus), basicamente por apresentarem cores
        semelhantes, no caso vermelho, branco e preto. Entretanto, existem várias diferenças entre
        estas serpentes. Uma das principais diferenças pode ser constatada na cabeça.
      </p>
      <p>
        A cabeça das Corais Verdadeiras é robusta e larga, com focinho curto e olhos bem pequenos.
        Já a cabeça das Falsas Corais é alongada, menos larga e os olhos são relativamente grandes.
      </p>
      <div className="figure-pair">
        <Figure
          src={`${IMG}/coral-x-falsa-cabecas-a.webp`}
          alt="Cabeça de coral verdadeira"
          caption="A"
        />
        <Figure
          src={`${IMG}/coral-x-falsa-cabecas-b.webp`}
          alt="Cabeça de falsa coral"
          caption="B"
        />
      </div>
      <p className="photo-credit">
        Comparação entre as cabeças das Corais Verdadeiras (A) e das Falsas Corais (B). Percebe-se
        que a cabeça das Corais verdadeiras é mais robusta, com focinho curto, olhos menores e as
        tríades (anéis) são organizados. Já nas Falsas Corais, a cabeça é alongada, assim como o
        focinho, os olhos são grandes e as tríades (anéis) são desorganizados. (Desenhos: Washington
        L. S. Vieira)
      </p>
      <p>
        Outra diferenciação entre as Corais Verdadeiras e Falsas, pode ser percebida na coloração.
        Embora ambas as serpentes apresentem tríades, apenas as Corais Verdadeiras apresentam as
        tríades (anéis) bem organizadas. Estes anéis circulam todo o corpo das Corais verdadeiras,
        se estendendo desde o dorso até o ventre, de forma contínua. Já nas Falsas Corais, os anéis
        não são organizados, e a principal diferença é que estes anéis não se estendem até o ventre,
        que neste caso é completamente branco (imaculado).
      </p>
      <div className="figure-pair">
        <Figure
          src={`${IMG}/coral-x-falsa-corpo-a.webp`}
          alt="Corpo de coral verdadeira"
          caption="A"
        />
        <Figure src={`${IMG}/coral-x-falsa-corpo-b.webp`} alt="Corpo de falsa coral" caption="B" />
      </div>
      <p className="photo-credit">
        Comparação do aspecto geral do corpo entre uma Coral Verdadeira (Micrurus potyguara) e uma
        Falsa Coral (Oxyrhopus trigeminus). Uma das principais diferenças pode ser notada no ventre
        das espécies. Onde A Coral Verdadeira apresenta o ventre com os anéis e a Coral Falsa
        apresenta o ventre completamente branco.
      </p>
      <p>
        Abaixo uma vista geral da diferença entre as serpentes do Gênero Micrurus e as do Gênero
        Oxyrhopus, baseado em exemplares vivos.
      </p>
      <div className="figure-pair">
        <Figure src={`${IMG}/coral-x-falsa-vivas-a.webp`} alt="Micrurus bonita viva" caption="A" />
        <Figure
          src={`${IMG}/coral-x-falsa-vivas-b.webp`}
          alt="Oxyrhopus trigeminus viva"
          caption="B"
        />
      </div>
      <p className="photo-credit">
        Figura A mostra um exemplar de Micrurus bonita, a Coral Verdadeira mais comum do estado da
        Paraíba. A imagem B mostra um exemplar de Oxyrhopus trigeminus, a Falsa Coral mais comum do
        Estado. (Foto: Gentil Filho).
      </p>
      <p>
        Embora a Falsa Coral Oxyrhopus trigeminus, seja a espécie de Falsa Coral mais comum na
        Paraíba, outras duas espécies também ocorrem no estado, entretanto, ambas estão restritas as
        áreas de Floresta Atlântica, estando ausente das áreas de Caatinga do Estado. São elas a
        Falsa Coral do Litoral de Ventre Manchado (Oxyrhopus guibei) e a Falsa Coral Petola
        (Oxyrhopus petolarius), descritas no catálogo.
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
