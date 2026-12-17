/**
 * Conteúdo do guia técnico "É uma Cobra Peçonhenta?", transcrito sem alterações do documento (inclusive a
 * grafia original). Arquivo gerado por tools/generate-guide.py: não edite à mão.
 */

export interface GuideImage {
  src: string
  width: number
  height: number
}

export type GuideBlock =
  | {
      type: 'title' | 'family' | 'genus' | 'subheading' | 'p'
      text: string
    }
  | { type: 'species'; text: string; scientificName: string }
  | { type: 'figure'; images: GuideImage[]; labels?: string[]; caption?: string }

export interface GuideSection {
  slug: string
  /** Rótulo no índice do guia. */
  label: string
  blocks: GuideBlock[]
}

export const GUIDE_TITLE = 'É uma Cobra Peçonhenta?'

/** Seções do guia, na ordem do documento. */
export const GUIDE_SECTIONS: GuideSection[] = [
  {
    slug: 'identificacao',
    label: 'Como saber se uma cobra é peçonhenta?',
    blocks: [
      {
        type: 'title',
        text: 'É uma Cobra Peçonhenta?',
      },
      {
        type: 'p',
        text: 'Este aplicativo tem como objetivo, ajudar na identificação das serpentes causadoras de acidentes ofídicos no estado da Paraíba, e foi pensado para ser usado por profissionais da área de saúde, como médicos e enfermeiros, assim como pela população em geral, que pode estar sujeita ao encontro de serpentes, principalmente na área rural do Estado. Na Paraíba existem 71 espécies de serpentes (cobras), porém, apenas 15 espécies apresentam potencial risco de acidente ofídico para as pessoas e animais domésticos. Destas 15, apenas 8 são de interesse médico por terem potencial para acidentes graves.',
      },
      {
        type: 'p',
        text: 'A primeira pergunta a ser respondida por este aplicativo é: Como saber se uma cobra é peçonhenta? Esta resposta é crucial para evitar acidentes ofídicos em qualquer situação.',
      },
      {
        type: 'p',
        text: 'Dentre as 8 espécies que possuem potencial para causar acidentes realmente graves, estão 5 espécies de Jararacas, uma espécie de cascavel e uma de surucucu, todas elas pertencentes à Família Viperidae. Outras 3 espécies são cobras corais verdadeiras, pertencentes à família Elapidae.',
      },
      {
        type: 'p',
        text: 'Todas as 5 espécies da família Viperidae mencionadas apresentam uma estrutura chamada fosseta loreal, que fica localizada entre o olho e a narina. Trata-se de um orifício (buraco) que consegue captar o calor das presas destes animais. As vezes dando a elas o nome de cobra de quatro ventas. Desenho esquemático abaixo.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/identificacao/cabeca-viperidae.webp',
            width: 900,
            height: 382,
          },
        ],
        caption:
          'Desenho da cabeça de uma Jararaca (Viperidae), as setas indicam as narinas, a fosseta loreal e os olhos. As setas indicam a narina, a fosseta loreal e os olhos (Desenho: Washington Vieira)',
      },
      {
        type: 'p',
        text: 'Uma vez que a espécie apresentar fosseta loreal, certamente, irá se tratar de uma espécie da família Viperidae, com potencial de causar acidentes ofídicos graves.',
      },
      {
        type: 'p',
        text: 'Diferente das serpentes da família Viperidae, as corais verdadeiras, não apresentam fosseta loreal. A cabeça das Corais Verdadeiras é robusta, apresentando olhos pequenos e os anéis (ou tríades) nas cores vermelho, preto e branco, que se estendem por todo o corpo, desde o dorso até o ventre, ou seja, circunda todo o corpo do animal. Como no desenho abaixo.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/identificacao/cabeca-coral.webp',
            width: 900,
            height: 411,
          },
        ],
        caption:
          'Desenho da cabeça de uma coral verdadeira (Elapidae) mostrando o padrão de coloração branco, preto e vermelho. (Desenho: Washington L. S. Vieira).',
      },
      {
        type: 'p',
        text: 'Dessa forma, qualquer serpente que apresente o padrão de coloração vermelho, preto e branco, deve ser considerada uma espécie potencialmente perigosa. A distinção entre corais verdadeiras e falsas, será abordada mais à adiante.',
      },
      {
        type: 'p',
        text: 'As outras 7 espécies que podem causar acidentes, são da família Dipsadidae e apresentam a cabeça com escamas grandes e de diferentes tamanhos, não havendo nenhuma característica específica para sua identificação como cobra peçonhenta. Como mostra o desenho abaixo',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/identificacao/cabeca-dipsadidae.webp',
            width: 900,
            height: 385,
          },
        ],
        caption:
          'Desenho da cabeça de uma cobra verde da espécie Philodryas olfersii (Dipsadidae). (Desenho: Washington L. S. Vieira).',
      },
      {
        type: 'p',
        text: 'Neste caso a identificação deve ser feita por um especialista, para evitar tratamento inadequado ou mesmo desnecessário.',
      },
      {
        type: 'p',
        text: 'Resumindo, se uma serpente apresentar fosseta loreal, e anéis nas cores vermelho, preto e branco, que se estendem do dorso ate o ventre, trata-se certamente de uma espécie peçonhenta. Recomenda-se cautela e muito cuidado. A regra principal para evitar acidentes ofídicos é sempre considerar uma serpente como peçonhenta, dessa forma, evitando contato e manuseio com o animal.',
      },
    ],
  },
  {
    slug: 'importancia-medica',
    label: 'Serpentes de Importância Médica no Estado da Paraíba',
    blocks: [
      {
        type: 'title',
        text: 'Serpentes de Importância Médica no Estado da Paraíba',
      },
      {
        type: 'p',
        text: 'Na Paraíba, existem 8 espécies de serpentes consideradas de importância médica e potenciais causadoras de acidentes graves. Elas estão distribuídas em duas famílias. A família Viperidae e a família Elapidae.',
      },
      {
        type: 'family',
        text: 'Família Viperidae (Cascavéis, Jararacas e Surucucus)',
      },
      {
        type: 'p',
        text: 'Na Paraíba existem uma espécie de Cascavel, três espécies de Jararacas e uma de Surucucu, as quais abordaremos separadamente.',
      },
      {
        type: 'genus',
        text: 'Gênero Crotalus',
      },
      {
        type: 'species',
        text: 'Cascavel (Crotalus durissus)',
        scientificName: 'Crotalus durissus',
      },
      {
        type: 'p',
        text: 'A Cascavel sul americana, apresenta uma ampla distribuição em quase toda a América do Sul, sendo uma espécie que pode habitar áreas bem preservadas, mas também áreas próximas a cidades. A espécie de Cascavel encontrada na Paraíba, habita todo o Estado, indo de áreas do litoral até o alto sertão (ver mapa). A principal característica que possibilita a identificação correta da Cascavel é o chocalho (guizo, maracá, crepitáculo) na ponta da cauda. Uma característica exclusiva desta espécie.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/crotalus-durissus.webp',
            width: 960,
            height: 733,
          },
        ],
        caption:
          'Exemplar de Cascavel, registrado no município de São José dos Cordeiros, Paraíba. (Foto: Washington L. S. Vieira).',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/crotalus-durissus-2.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Detalhe do chocalho (guizo, maracá ou crepitáculo) na ponta da cauda (Fofo: Marco Freitas).',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/crotalus-durissus-mapa.webp',
            width: 597,
            height: 337,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Cascavel (Crotalus durissus) no estado da Paraíba. As áreas em azul, correspondem aos municípios onde a espécie já foi registrada',
      },
      {
        type: 'genus',
        text: 'Gênero Bothrops',
      },
      {
        type: 'p',
        text: 'Na Paraíba há registros de três espécies de Jararacas, são elas: A Jararaca da Mata, a Jararaca da Seca e a Jararaca do Jabre. Abaixo abordaremos cada uma delas separadamente.',
      },
      {
        type: 'species',
        text: 'Jararaca da Mata (Bothrops leucurus)',
        scientificName: 'Bothrops leucurus',
      },
      {
        type: 'p',
        text: 'A Jararaca da Mata é a maior jararaca encontrada na paraíba, com alguns exemplares podendo chegar até um metro e vinte de comprimento. É uma espécie endêmica da Floresta Atlântica (só ocorre no bioma Mata Atlântica), dessa forma, estando restrita a áreas do litoral e a algumas poucas áreas da região de Brejo do Estado (ver mapa). Esta espécie pode habitar o interior das florestas, mas também pode ser encontrada em áreas próximas a cidade e em plantações. Se alimenta de roedores quando adulta e de pequenos anfíbios quando filhote.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/bothrops-leucurus.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Exemplar adulto de Jararaca da Mata (Bothrops leucurus), registrado no município de Mamanguape. (Foto: Frederico França)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/bothrops-leucurus-2.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Exemplar de Jararaca da Mata (Bothrops leucurus) encontrado no município de Rio Tinto (Foto: Frederico França)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/bothrops-leucurus-mapa.webp',
            width: 600,
            height: 343,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Jararaca da Mata (Bothrops leucurus) no estado da Paraíba. As áreas em azul, correspondem aos municípios onde a espécie já foi registrada.',
      },
      {
        type: 'species',
        text: 'Jararaca da Seca (Bothrops erythromelas)',
        scientificName: 'Bothrops erythromelas',
      },
      {
        type: 'p',
        text: 'A Jararaca da Seca é sem dúvidas, a Jararaca mais comum encontrada na Paraíba. Diferentemente da Jararaca da Mata, a Jararaca da seca é endêmica da Caatinga (só ocorre na Caatinga), habitando todo o interior do Estado. Trata-se de uma espécie pequena, podendo chegar a 60 centímetros ou um pouco mais. Embora seja uma espécie de pequeno porte, ela é a principal causadora de acidentes ofídicos na Paraíba. A espécie ocorre em áreas de Caatinga bem preservadas, mas também é comummente encontrada em áreas próximas a cidades, plantações e até mesmo em terrenos baldios dentro de cidades.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/bothrops-erythromelas.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Exemplar de Jararaca da Seca (Bothrops erythromelas) encontrado na cidade de Campina Grande, Paraíba. (Foto: Marco Freitas)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/bothrops-erythromelas-mapa.webp',
            width: 586,
            height: 346,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Jararaca da Seca (Bothrops erythromelas) no estado da Paraíba. As áreas em azul, correspondem aos municípios onde a espécie já foi registrada',
      },
      {
        type: 'species',
        text: 'Jararaca do Jabre (Bothrops jabrensis)',
        scientificName: 'Bothrops jabrensis',
      },
      {
        type: 'p',
        text: 'A Jararaca do Jabre, é sem dúvidas a Jararaca mais rara encontrada na Paraíba. A espécie foi descrita em 2022, quando foi encontrada no Pico do Jabre, no município de Maturéia, Paraíba. Trata-se de uma espécie pequena, podendo chegar até 60 centímetros de comprimento. Ainda não se tem informações detalhadas sobre sua ecologia, mas aparentemente, a Jararaca do Jabre, está associada a áreas com altas altitudes, exatamente como o Pico do Jabre, e também apresenta hábitos semi-arborícolas.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/bothrops-jabrensis.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Exemplar da Jararaca do Jabre (Bothrops jabrensis), registrado no município de Maturéia, Paraíba. (Foto : Marco Freitas)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/bothrops-jabrensis-mapa.webp',
            width: 607,
            height: 360,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Jararaca do Jabre (Bothrops jabrensis) no estado da Paraíba. A área em azul, corresponde ao município onde a espécie já foi registrada',
      },
      {
        type: 'genus',
        text: 'Gênero Lachesis',
      },
      {
        type: 'species',
        text: 'Surucucu, Surucucu Pico do Jaca (Lachesis rhombeata)',
        scientificName: 'Lachesis rhombeata',
      },
      {
        type: 'p',
        text: 'A Surucucu é uma serpente de grande porte, sendo comum o encontro de exemplares com mais de 2 metros de comprimento. Na Paraíba, ela é encontrada apenas na região de Floresta Atlântica, e pode ser considerada uma espécie rara, com poucos encontros registrados. Trata-se de uma espécie que pode se alimentar de roedores de pequeno e médio porte, como ratos e até mesmo ouriços). O nome Pico do Jaca, lhe é atribuído pelo formato das escamas do dorso, as quais lembram as protuberâncias encontradas na casca da Jaca. Uma das características mais interessantes dessa espécie é que a cauda termina em um espinho caudal, característica, única do gênero.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/lachesis-rhombeata.webp',
            width: 960,
            height: 633,
          },
        ],
        caption:
          'Exemplar de Surucucu (Lachesis rhombeata), encontrado no município de Cruz do Espírito Santo, Paraíba. (Foto: Gentil Filho)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/lachesis-rhombeata-2.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Exemplar de Surucucu (Lachesis rhombeata) encontrado no município de João Pessoa (Foto: Ellen Vanessa)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/lachesis-rhombeata-mapa.webp',
            width: 583,
            height: 375,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Surucucu (Lachesis rhombeata) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada',
      },
    ],
  },
  {
    slug: 'caudas',
    label: 'Caudas dos gêneros da família Viperidae',
    blocks: [
      {
        type: 'p',
        text: 'Uma das formas de diferencias os gêneros da Família Viperidae, na Paraíba, é através das diferentes características das caudas. As Cascavéis, Jararacas e Surucucus, apresentam caudas diferentes e tal diferenciação pode ser feita com precisão, mesmo em casos onde a serpente causadora do acidente tenha sido morta. Neste caso, mesmo que o corpo da serpente esteja mutilado (especialmente a região da cabeça), os diferentes tipos de cauda podem ajudar a identificar o gênero da espécie, como no desenho abaixo.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/identificacao/caudas-viperidae.webp',
            width: 802,
            height: 900,
          },
        ],
        caption:
          'Caudas dos gêneros da família Viperidae. À esquerda cauda do gênero Bothrops (Jararacas), terminando em escamas finamente divididas. Ao centro cauda do gênero Lachesis (Surucucus), com escamas finamente divididas e presença de espinho caudal na extremidade. À direita cauda do gênero Crotalus (Cascavéis) evidenciando a presença de crepitáculo (guizo). (Desenhos: Washington L. S. Vieira).',
      },
    ],
  },
  {
    slug: 'elapidae',
    label: 'Família Elapidae (Corais Verdadeiras)',
    blocks: [
      {
        type: 'family',
        text: 'Família Elapidae (Corais Verdadeiras)',
      },
      {
        type: 'genus',
        text: 'Gênero Micrurus',
      },
      {
        type: 'species',
        text: 'Coral verdadeira (Micrurus ibiboboca)',
        scientificName: 'Micrurus ibiboboca',
      },
      {
        type: 'p',
        text: 'A Coral Verdadeira é uma serpente de pequeno porte, com alguns exemplares chegando a 90 centímetros de comprimento, e está distribuída em todo o estado da paraíba, tanto nas áreas de Caatinga como de Floresta Atlântica, podendo considerada uma espécie comum. Habita áreas bem preservadas, assim como áreas alteradas, sendo encontrada inclusive dentro de áreas urbanas. O padrão de cor em tríades na sequência vermelho, preto e branco, formando anéis que se estendem do dorso até o ventre é uma característica marcante da espécie.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/micrurus-ibiboboca.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Exemplar de Cobra Coral Verdaderia (Micrurus ibiboboca), encontrado no município de Sumé, Paraíba (Foto: Washington L. S. Vieira)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/micrurus-ibiboboca-mapa.webp',
            width: 595,
            height: 349,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Coral Verdadeira (Micrurus ibiboboca) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada',
      },
      {
        type: 'species',
        text: 'Coral Verdadeira (Micrurus bonita)',
        scientificName: 'Micrurus bonita',
      },
      {
        type: 'p',
        text: 'A Coral Verdadeira foi descrita recentemente no ano de 2024, após uma extensa revisão de exemplares. Antes da descrição forma de Micrurus bonita, os exemplares dessa espécie eram atribuídos a espécie M. ibiboboca, só a pós a revisão é que as duas espécies foram separadas. Existem várias diferenças entre M. ibiboboca e M. bonita, e uma das que se pode ver a olho nu, está no primeiro anel branco após a cabeça. Este primeiro anel branco em M. ibiboboca apresenta as escamas barrancas com as bordas pontilhadas de preto; já em M. bonita, este primeiro anel branco após a cabeça é completamente branco (imaculado), sem nenhuma pigmentação preta.',
      },
      {
        type: 'p',
        text: 'A Coral Verdadeira (Micrurus bonita) pode chegar até 80 centímetros de comprimento ou um pouco mais, e se distribui em todo o estado da Paraíba, desde áreas de Floresta Atlântica como áreas de Caatinga. Em alguns locais da Paraíba, as duas espécies já foram encontradas na mesma área. Esta espécie também apresenta tríades na sequência vermelho, preto e branco, formando anéis que se estendem do dorso até o ventre.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/micrurus-bonita.webp',
            width: 960,
            height: 640,
          },
        ],
        caption:
          'Exemplar de Cobra Coral Verdaderia (Micrurus bonita), encontrado no município de Santa Rita, Paraíba (Foto: Gentil Filho)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/micrurus-bonita-mapa.webp',
            width: 592,
            height: 347,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Coral Verdadeira (Micrurus ibiboboca) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada',
      },
      {
        type: 'species',
        text: 'Coral Verdadeira (Micrurus potyguara)',
        scientificName: 'Micrurus potyguara',
      },
      {
        type: 'p',
        text: 'Dentre as espécies de Corais Verdadeiras, a espécie Micrurus potyguara é a mais rara de todas. Habitando exclusivamente áreas de Floresta Atlântica no litoral do Estado. Trata-se de uma espécie que pode chegar até 90 centímetro de comprimento, e assim como as outras espécies de Corais Verdadeiras que habitam a Paraíba, ela também apresenta tríades nas cores vermelho preto e branco, porém, os anéis brancos, são fortemente pigmentados com preto em todo o corpo, além de apresentar o focinho preto.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/micrurus-potyguara.webp',
            width: 960,
            height: 580,
          },
        ],
        caption:
          'Exemplar de Coral Verdadeira (Micrurus potyguara) encontrado no município de João Pessoa, Paraíba. (Foto: Cláudio Sampaio)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/micrurus-potyguara-mapa.webp',
            width: 572,
            height: 351,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Coral Verdadeira (Micrurus potyguara) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada.',
      },
      {
        type: 'subheading',
        text: 'Comparação entre as cabeças e padrão de cor entre as espécies de Corais Verdadeiras encontradas na Paraíba',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/identificacao/corais-comparacao-cabecas.webp',
            width: 790,
            height: 639,
          },
        ],
        caption:
          'Vistas dorsal, lateral e ventral das espécies de Corais Verdadeiras. Letra A e B- Micrurus potyguara. Letras C e D Micrurus ibiboboca, Letras E e F Micrurus bonita. (Desenhos: Washington L. S. Vieira)',
      },
    ],
  },
  {
    slug: 'corais-falsas-corais',
    label:
      'Diferenciação entre Corais Verdadeiras (Gênero Micrurus) e Falsas Corais (Gênero Oxyrhopus)',
    blocks: [
      {
        type: 'family',
        text: 'Diferenciação entre Corais Verdadeiras (Gênero Micrurus) e Falsas Corais (Gênero Oxyrhopus)',
      },
      {
        type: 'p',
        text: 'Na Paraíba as três espécies de Falsas Corais (Gênero Oxyrhopus) podem ser confundidas com as três espécies de Corais Verdadeiras (Gênero Micrurus), basicamente por apresentarem cores semelhantes, no caso vermelho, branco e preto. Entretanto, existem várias diferenças entre estas serpentes. Uma das principais diferenças pode ser constatada na cabeça.',
      },
      {
        type: 'p',
        text: 'A cabeça das Corais Verdadeiras é robusta e larga, com focinho curto e olhos bem pequenos. Já a cabeça das Falsas Corais é alongada, menos larga e os olhos são relativamente grandes.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/identificacao/coral-x-falsa-cabecas-a.webp',
            width: 900,
            height: 412,
          },
          {
            src: '/identificacao/coral-x-falsa-cabecas-b.webp',
            width: 900,
            height: 394,
          },
        ],
        labels: ['A', 'B'],
        caption:
          'Comparação entre as cabeças das Corais Verdadeiras (A) e das Falsas Corais (B). Percebe-se que a cabeça das Corais verdadeiras é mais robusta, com focinho curto, olhos menores e as tríades (anéis) são organizados. Já nas Falsas Corais, a cabeça é alongada, assim como o focinho, os olhos são grandes e as tríades (anéis) são desorganizados. (Desenhos: Washington L. S. Vieira)',
      },
      {
        type: 'p',
        text: 'Outra diferenciação entre as Corais Verdadeiras e Falsas, pode ser percebida na coloração. Embora ambas as serpentes apresentem tríades, apenas as Corais Verdadeiras apresentam as tríades (anéis) bem organizadas. Estes anéis circulam todo o corpo das Corais verdadeiras, se estendendo desde o dorso até o ventre, de forma contínua. Já nas Falsas Corais, os anéis não são organizados, e a principal diferença é que estes anéis não se estendem até o ventre, que neste caso é completamente branco (imaculado).',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/identificacao/coral-x-falsa-corpo-a.webp',
            width: 900,
            height: 442,
          },
          {
            src: '/identificacao/coral-x-falsa-corpo-b.webp',
            width: 900,
            height: 555,
          },
        ],
        labels: ['A', 'B'],
        caption:
          'Comparação do aspecto geral do corpo entre uma Coral Verdadeira (Micrurus potyguara) e uma Falsa Coral (Oxyrhopus trigeminus). Uma das principais diferenças pode ser notada no ventre das espécies. Onde A Coral Verdadeira apresenta o ventre com os anéis e a Coral Falsa apresenta o ventre completamente branco.',
      },
      {
        type: 'p',
        text: 'Abaixo uma vista geral da diferença entre as serpentes do Gênero Micrurus e as do Gênero Oxyrhopus, baseado em exemplares vivos.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/identificacao/coral-x-falsa-vivas-a.webp',
            width: 900,
            height: 630,
          },
          {
            src: '/identificacao/coral-x-falsa-vivas-b.webp',
            width: 900,
            height: 497,
          },
        ],
        labels: ['A', 'B'],
        caption:
          'Figura A mostra um exemplar de Micrurus Bonita, a Coral Verdadeira Mais comum do estado da Paraíba. A imagem B mostra um exemplar de Oxyrhopus trigeminus, a Falsa Coral mais comum do Estado. (Foto: Gentil Filho).',
      },
      {
        type: 'p',
        text: 'Embora a Falsa Coral Oxyrhopus trigeminus, seja a espécie de Falsa Coral mais comum na Paraíba, outras duas espécies também ocorrem no estado, entretanto, ambas estão restritas as áreas de Floresta Atlântica, estando ausente das áreas de Caatinga do Estado. São elas:F',
      },
      {
        type: 'species',
        text: 'Falsa Coral do Litoral de Ventre Manchado (Oxyrhopus guibei)',
        scientificName: 'Oxyrhopus guibei',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/oxyrhopus-guibei.webp',
            width: 960,
            height: 542,
          },
          {
            src: '/species/oxyrhopus-guibei-2.webp',
            width: 883,
            height: 960,
          },
        ],
      },
      {
        type: 'p',
        text: 'A falsa Coral do Litoral, possui todas as características de uma Falsa coral (cabaça e focinhos alongados, olhos grandes, anéis irregulares). Entretanto, o ventre não é branco, mas sim, manchado de forma irregular pelo preto e vermelho. (Foto: Gentil Filho).',
      },
      {
        type: 'species',
        text: 'Falsa Coral Petola (Oxyrhopus petolarius)',
        scientificName: 'Oxyrhopus petolarius',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/oxyrhopus-petolarius.webp',
            width: 960,
            height: 763,
          },
        ],
      },
      {
        type: 'p',
        text: 'A Falsa Coral Petola apresenta uma tonalidade um pouco diferente, onde tons de cinza e vermelho rosáceo são bem característicos no dorso. O ventre desta espécie é completamente branco. Ela também apresenta o cabeça e o focinho alongados, olhos grandes e anéis irregulares. (Foto: Gentil Filho).',
      },
    ],
  },
  {
    slug: 'outras-especies',
    label: 'Outras Espécies de importância Médica',
    blocks: [
      {
        type: 'family',
        text: 'Outras Espécies de importância Médica',
      },
      {
        type: 'p',
        text: 'As principais espécies de importância médica na Paraíba são as espécies das famílias Viperidae e Elapidae, entretanto, dentro da família Dipsadidae, três outros gêneros merecem menção, pois as espécies representantes também são consideradas de importância médica. Os gêneros em questão são Philodryas, Thamnpodynastes e Dryophylax. Todos eles amplamente distribuídos em território paraibano. Abaixo, abordaremos cada espécie separadamente.',
      },
      {
        type: 'genus',
        text: 'Gênero Philodryas',
      },
      {
        type: 'species',
        text: 'Cobra Verde (Philodryas olfersii)',
        scientificName: 'Philodryas olfersii',
      },
      {
        type: 'p',
        text: 'Trata-se de uma serpente de médio porte, podendo atingir facilmente mais de um metro de comprimento. É a única espécie na Paraíba, que apresenta a coloração verde uniforme, tanto no dorso como no ventre. Embora os acidentes com esta espécie sejam raros no Estado, é uma serpente que merece atenção, pois apresenta o veneno com propriedades semelhante as das Jararacas. Na Paraíba, pode ser considerada uma espécie muito comum, habitando tanto áreas de Floresta Atlântica como Caatinga. Não é uma espécie exigente em relação ao habitat, podendo ocorrer tanto em áreas bem preservadas como alteradas, incluindo áreas urbanas.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/philodryas-olfersii.webp',
            width: 960,
            height: 586,
          },
        ],
        caption:
          'Exemplar de Cobra Verde (Philodryas olfersii), registrado no município de João Pessoa. (Foto: Gentil Filho).',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/philodryas-olfersii-mapa.webp',
            width: 561,
            height: 325,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Cobra Verde (Philodryas olfersii) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada.',
      },
      {
        type: 'species',
        text: 'Cobra Corre Campo (Philodryas nattereri)',
        scientificName: 'Philodryas nattereri',
      },
      {
        type: 'p',
        text: 'A Corre Campo, é uma espécie que pode atingir mais de um metro, sendo comum encontrar exemplares que excedem este tamanho. Embora ocorra em todo o Estado, tanto na Floresta Atlântica como Na Caatinga, é sem nenhuma dúvida, muito mais comum na Caatinga, podendo ser, em algumas áreas, a espécie de serpente mais facilmente encontrada. Os acidentes com esta espécie são raros, entretanto, podem causar inchaço e necrose no local da picada.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/philodryas-nattereri.webp',
            width: 960,
            height: 541,
          },
        ],
        caption:
          'Exemplar de Corre Campo (Philodryas nattereri), registrado no município de Santa Rita. (Foto: Gentil Filho).',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/philodryas-nattereri-mapa.webp',
            width: 566,
            height: 333,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Cobra Corre campo (Philodryas nattereri) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada.',
      },
      {
        type: 'species',
        text: 'Cobra Parelheira (Philodryas patagoniensis)',
        scientificName: 'Philodryas patagoniensis',
      },
      {
        type: 'p',
        text: 'A Cobra Parelheira, assim como as demais espécies do gênero, também pode passar de um metro de comprimento facilmente. É sem dúvidas a espécie menos comum do gênero no estado. Sua ocorrência está limitada a áreas do litoral, não sendo encontrada na Caatinga paraibana. Nas áreas do litoral, está muito associada a áreas de restinga, mas também pode ser encontrada em áreas de Floresta Fechada',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/philodryas-patagoniensis.webp',
            width: 960,
            height: 791,
          },
        ],
        caption:
          'Exemplar de Cobra Parelheira (Philodryas patagoniensis), registrado no município de João Pessoa. (Foto: Gentil Filho).',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/philodryas-patagoniensis-mapa.webp',
            width: 565,
            height: 335,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Cobra Parelheira (Philodryas patagoniensis) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada.',
      },
      {
        type: 'genus',
        text: 'Gênero Thamnodynastes',
      },
      {
        type: 'p',
        text: 'O Gênero Thamnodynastes está distribuído por todo o Estado, tendo suas espécies encontradas tanto na Floresta Atlântica como na Caatinga. Os acidentes com serpentes deste gênero são raros, porém, podem causar hemorragia e necrose no local da picada. Abaixo, abordaremos as duas espécies que ocorrem na Paraíba.',
      },
      {
        type: 'species',
        text: 'Cobra Cipó (Thamnodynastes pallidus)',
        scientificName: 'Thamnodynastes pallidus',
      },
      {
        type: 'p',
        text: 'Esta espécie de Cobra Cipó. É raramente vista durante o dia, porém, é uma das espécies mais abundantes nas áreas de Floresta Atlântica da Paraíba. Esta espécie está restrita a Floresta Atlântica, não sendo encontrada na Caatinga Paraibana. Trata-se de uma serpente de pequeno porte, podendo atingir no máximo setenta centímetros de comprimento e é muito comum vê-la a noite, escalando a vegetação. Os acidentes com esta espécie são muito raros.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/thamnodynastes-pallidus.webp',
            width: 960,
            height: 719,
          },
        ],
        caption:
          'Exemplar de Cobra Cipó (Thamnodynastes pallidus), registrado no município de João Pessoa. (Foto: Gentil Filho).',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/thamnodynastes-pallidus-mapa.webp',
            width: 567,
            height: 335,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Cobra Cipó (Thamnodynastes pallidus) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada.',
      },
      {
        type: 'species',
        text: 'Cobra Cipó Sertaneja (Thamnodynastes sertanejo)',
        scientificName: 'Thamnodynastes sertanejo',
      },
      {
        type: 'p',
        text: 'A Cobra Cipó Sertaneja é uma espécie que habita as áreas de Caatinga da Paraíba, estando ausente das áreas de Floresta Atlântica do Estado. É uma serpente que não é comum, e conta com poucos registros na Paraíba. Trata-se de uma espécie de pequeno porte, com alguns exemplares chegando até 90 centímetros. Os acidentes com esta espécie são bem raros, até mesmo pelo difícil encontro da espécie. Pode habitar áreas de Caatinga bem preservadas e alteradas, sendo até mesmo possível encontra-la em áreas de plantação.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/thamnodynastes-sertanejo.webp',
            width: 960,
            height: 673,
          },
        ],
        caption:
          'Exemplar de Cobra Cipó (Thamnodynastes sertanejo), registrado no município de Sumé. (Foto: Washington L. S. Vieira).',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/thamnodynastes-sertanejo-mapa.webp',
            width: 559,
            height: 330,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Cobra Cipó Sertaneja (Thamnodynastes sertanejo) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada.',
      },
      {
        type: 'genus',
        text: 'Gênero Dryopylax',
      },
      {
        type: 'p',
        text: 'As duas espécies do gênero Dryophylax que são abordadas, pertenciam anteriormente ao gênero Thamnodynastes, portanto é possível que estas espécies sejam reportadas como pertencentes ao gênero Thamnodynastes em fontes de informação mais antigas. Na Paraíba, duas espécies do gênero Dryophylax podem causar acidentes, embora estes sejam raros.',
      },
      {
        type: 'species',
        text: 'Cobra Espada, Falsa Jararaca (Dryophylax Phoenix)',
        scientificName: 'Dryophylax phoenix',
      },
      {
        type: 'p',
        text: 'A Cobra Espada é uma serpente típica das áreas de Caatinga do Estado. Podendo ser comumente encontrada, tanto em áreas bem preservadas da Caatinga, assim como em áreas alteradas e até mesmo em áreas urbanas. Esta espécie não habita as áreas de Floresta Atlântica da paraíba, sendo exclusiva da Caatinga. É uma serpente de pequeno porte, chegando a alcançar sessenta centímetros de comprimento. Os acidentes com esta espécie não são comuns, porem o veneno pode causar necrose e dor intensa.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/dryophylax-phoenix.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Exemplar de Cobra Espada (Dryophylax phoenix), registrado no município de Arco Verde, Caatinga Pernambucana. (Foto: Marco Freitas)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/dryophylax-phoenix-mapa.webp',
            width: 579,
            height: 342,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Cobra Espada (Dryophylax phoenix) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada.',
      },
      {
        type: 'species',
        text: 'Falsa Jararaca (Dryophylax almae)',
        scientificName: 'Dryophylax almae',
      },
      {
        type: 'p',
        text: 'Esta espécie de Falsa Jararaca habita exclusivamente as áreas de Caatinga na Paraíba, estando ausente na Floresta Atlântica do Estado. É uma serpente pouco encontrada, o que resulta em raros acidentes. É uma espécie de pequeno porte, chegando no máximo a sessenta centímetros de comprimento.',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/dryophylax-almae.webp',
            width: 960,
            height: 720,
          },
        ],
        caption:
          'Exemplar de Falsa Jararaca (Dryophylax almae), registrado no município de Bezerros, Caatinga Pernambucana. (Foto: Marco Freitas)',
      },
      {
        type: 'figure',
        images: [
          {
            src: '/species/dryophylax-almae-mapa.webp',
            width: 578,
            height: 340,
          },
        ],
        caption:
          'Mapa mostrando os registros da espécie Falsa Jararaca (Dryophylax almae) no estado da Paraíba. A área em azul, corresponde aos municípios onde a espécie já foi registrada.',
      },
    ],
  },
  {
    slug: 'como-evitar-acidentes',
    label: 'Como Evitar Acidentes Ofídicos e o que fazer em caso de acidente (picada)',
    blocks: [
      {
        type: 'family',
        text: 'Como Evitar Acidentes Ofídicos e o que fazer em caso de acidente (picada)',
      },
      {
        type: 'p',
        text: 'Algumas precauções simples podem evitar acidentes ofídicos. Recomenda-se nunca se aproximar de uma serpente, mesmo que esta esteja calma e inerte. A distância é sempre o melhor cuidado. No caso de trabalhos em ambientes onde pode haver serpentes, é de grande importância o uso de botas de cano alto ou perneiras, assim como luvas de couro. Estes equipamentos protegem os pés, pernas e mãos, que geralmente são os locais que mais sofrem picadas.',
      },
      {
        type: 'p',
        text: 'Em casos que a serpente é encontrada em áreas residenciais, deve-se chamar a polícia ambiental ou o corpo de bombeiros, para que o animal seja resgatado e relocado para uma área adequada. Nunca, em nenhuma hipótese, uma pessoa não treinada deve manusear uma serpente.',
      },
      {
        type: 'p',
        text: 'No caso de acidente, algumas ações devem ser tomadas. A primeira é acalmar a vítima, mantendo-a em repouso, ou tendo um esforço mínimo, dessa forma evitando que os batimentos cardíacos acelerem e o veneno se espalhe com mais rapidez. Em seguida, deve-se procurar atendimento médico em hospitais especializados. Também é apropriado lavar o local da picada com água e sabão. Estes são todos os primeiros socorros que um a vítima de acidente ofídico deve receber.',
      },
      {
        type: 'p',
        text: 'Práticas como, garrotes e torniquetes, assim como o uso de ervas, fumo e outras substancias não devem ser feitas em nenhuma hipótese. Uma vez que estas medidas, além de ineficazes, podem piorar o estado de saúde da vítima.',
      },
    ],
  },
]
