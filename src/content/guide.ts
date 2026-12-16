/**
 * Conteúdo do guia técnico "É uma Cobra Peçonhenta?", transcrito sem alterações (inclusive a grafia do original).
 * Não edite à mão: o texto deve acompanhar o documento.
 */

export const GUIDE_TITLE = 'É uma Cobra Peçonhenta?'

/** Título da seção de prevenção e primeiros socorros, exibido nas páginas de segurança. */
export const CARE_HEADING =
  'Como Evitar Acidentes Ofídicos e o que fazer em caso de acidente (picada)'

export type IdentifyBlock =
  | { type: 'p' | 'h2'; text: string }
  | { type: 'figure'; images: string[]; labels?: string[]; alt: string; caption: string }

/** Página "Como identificar uma cobra?", na ordem do documento. */
export const IDENTIFY_BLOCKS: IdentifyBlock[] = [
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
    images: ['cabeca-viperidae'],
    alt: 'Desenho da cabeça de uma jararaca',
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
    images: ['cabeca-coral'],
    alt: 'Desenho da cabeça de uma coral verdadeira',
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
    images: ['cabeca-dipsadidae'],
    alt: 'Desenho da cabeça de uma cobra verde',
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
  {
    type: 'p',
    text: 'Uma das formas de diferencias os gêneros da Família Viperidae, na Paraíba, é através das diferentes características das caudas. As Cascavéis, Jararacas e Surucucus, apresentam caudas diferentes e tal diferenciação pode ser feita com precisão, mesmo em casos onde a serpente causadora do acidente tenha sido morta. Neste caso, mesmo que o corpo da serpente esteja mutilado (especialmente a região da cabeça), os diferentes tipos de cauda podem ajudar a identificar o gênero da espécie, como no desenho abaixo.',
  },
  {
    type: 'figure',
    images: ['caudas-viperidae'],
    alt: 'Desenho das caudas de jararaca, surucucu e cascavel',
    caption:
      'Caudas dos gêneros da família Viperidae. À esquerda cauda do gênero Bothrops (Jararacas), terminando em escamas finamente divididas. Ao centro cauda do gênero Lachesis (Surucucus), com escamas finamente divididas e presença de espinho caudal na extremidade. À direita cauda do gênero Crotalus (Cascavéis) evidenciando a presença de crepitáculo (guizo). (Desenhos: Washington L. S. Vieira).',
  },
  {
    type: 'h2',
    text: 'Comparação entre as cabeças e padrão de cor entre as espécies de Corais Verdadeiras encontradas na Paraíba',
  },
  {
    type: 'figure',
    images: ['corais-comparacao-cabecas'],
    alt: 'Vistas dorsal, lateral e ventral das três corais verdadeiras',
    caption:
      'Vistas dorsal, lateral e ventral das espécies de Corais Verdadeiras. Letra A e B- Micrurus potyguara. Letras C e D Micrurus ibiboboca, Letras E e F Micrurus bonita. (Desenhos: Washington L. S. Vieira)',
  },
  {
    type: 'h2',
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
    images: ['coral-x-falsa-cabecas-a', 'coral-x-falsa-cabecas-b'],
    labels: ['A', 'B'],
    alt: 'Cabeças de coral verdadeira (A) e de falsa coral (B)',
    caption:
      'Comparação entre as cabeças das Corais Verdadeiras (A) e das Falsas Corais (B). Percebe-se que a cabeça das Corais verdadeiras é mais robusta, com focinho curto, olhos menores e as tríades (anéis) são organizados. Já nas Falsas Corais, a cabeça é alongada, assim como o focinho, os olhos são grandes e as tríades (anéis) são desorganizados. (Desenhos: Washington L. S. Vieira)',
  },
  {
    type: 'p',
    text: 'Outra diferenciação entre as Corais Verdadeiras e Falsas, pode ser percebida na coloração. Embora ambas as serpentes apresentem tríades, apenas as Corais Verdadeiras apresentam as tríades (anéis) bem organizadas. Estes anéis circulam todo o corpo das Corais verdadeiras, se estendendo desde o dorso até o ventre, de forma contínua. Já nas Falsas Corais, os anéis não são organizados, e a principal diferença é que estes anéis não se estendem até o ventre, que neste caso é completamente branco (imaculado).',
  },
  {
    type: 'figure',
    images: ['coral-x-falsa-corpo-a', 'coral-x-falsa-corpo-b'],
    labels: ['A', 'B'],
    alt: 'Corpo de coral verdadeira (A) e de falsa coral (B)',
    caption:
      'Comparação do aspecto geral do corpo entre uma Coral Verdadeira (Micrurus potyguara) e uma Falsa Coral (Oxyrhopus trigeminus). Uma das principais diferenças pode ser notada no ventre das espécies. Onde A Coral Verdadeira apresenta o ventre com os anéis e a Coral Falsa apresenta o ventre completamente branco.',
  },
  {
    type: 'p',
    text: 'Abaixo uma vista geral da diferença entre as serpentes do Gênero Micrurus e as do Gênero Oxyrhopus, baseado em exemplares vivos.',
  },
  {
    type: 'figure',
    images: ['coral-x-falsa-vivas-a', 'coral-x-falsa-vivas-b'],
    labels: ['A', 'B'],
    alt: 'Micrurus bonita (A) e Oxyrhopus trigeminus (B) vivas',
    caption:
      'Figura A mostra um exemplar de Micrurus Bonita, a Coral Verdadeira Mais comum do estado da Paraíba. A imagem B mostra um exemplar de Oxyrhopus trigeminus, a Falsa Coral mais comum do Estado. (Foto: Gentil Filho).',
  },
  {
    type: 'p',
    text: 'Embora a Falsa Coral Oxyrhopus trigeminus, seja a espécie de Falsa Coral mais comum na Paraíba, outras duas espécies também ocorrem no estado, entretanto, ambas estão restritas as áreas de Floresta Atlântica, estando ausente das áreas de Caatinga do Estado. São elas:F',
  },
]

export type CatalogEntry =
  | { type: 'heading'; level: 1 | 2; text: string }
  | { type: 'text'; text: string }
  | { type: 'species'; scientificName: string }

/** Organização do catálogo por família e gênero, como no documento. */
export const CATALOG_ENTRIES: CatalogEntry[] = [
  { type: 'heading', level: 1, text: 'Serpentes de Importância Médica no Estado da Paraíba' },
  {
    type: 'text',
    text: 'Na Paraíba, existem 8 espécies de serpentes consideradas de importância médica e potenciais causadoras de acidentes graves. Elas estão distribuídas em duas famílias. A família Viperidae e a família Elapidae.',
  },
  { type: 'heading', level: 1, text: 'Família Viperidae (Cascavéis, Jararacas e Surucucus)' },
  {
    type: 'text',
    text: 'Na Paraíba existem uma espécie de Cascavel, três espécies de Jararacas e uma de Surucucu, as quais abordaremos separadamente.',
  },
  { type: 'heading', level: 2, text: 'Gênero Crotalus' },
  { type: 'species', scientificName: 'Crotalus durissus' },
  { type: 'heading', level: 2, text: 'Gênero Bothrops' },
  {
    type: 'text',
    text: 'Na Paraíba há registros de três espécies de Jararacas, são elas: A Jararaca da Mata, a Jararaca da Seca e a Jararaca do Jabre. Abaixo abordaremos cada uma delas separadamente.',
  },
  { type: 'species', scientificName: 'Bothrops leucurus' },
  { type: 'species', scientificName: 'Bothrops erythromelas' },
  { type: 'species', scientificName: 'Bothrops jabrensis' },
  { type: 'heading', level: 2, text: 'Gênero Lachesis' },
  { type: 'species', scientificName: 'Lachesis rhombeata' },
  { type: 'heading', level: 1, text: 'Família Elapidae (Corais Verdadeiras)' },
  { type: 'heading', level: 2, text: 'Gênero Micrurus' },
  { type: 'species', scientificName: 'Micrurus ibiboboca' },
  { type: 'species', scientificName: 'Micrurus bonita' },
  { type: 'species', scientificName: 'Micrurus potyguara' },
  {
    type: 'heading',
    level: 1,
    text: 'Diferenciação entre Corais Verdadeiras (Gênero Micrurus) e Falsas Corais (Gênero Oxyrhopus)',
  },
  { type: 'species', scientificName: 'Oxyrhopus trigeminus' },
  { type: 'species', scientificName: 'Oxyrhopus guibei' },
  { type: 'species', scientificName: 'Oxyrhopus petolarius' },
  { type: 'heading', level: 1, text: 'Outras Espécies de importância Médica' },
  {
    type: 'text',
    text: 'As principais espécies de importância médica na Paraíba são as espécies das famílias Viperidae e Elapidae, entretanto, dentro da família Dipsadidae, três outros gêneros merecem menção, pois as espécies representantes também são consideradas de importância médica. Os gêneros em questão são Philodryas, Thamnpodynastes e Dryophylax. Todos eles amplamente distribuídos em território paraibano. Abaixo, abordaremos cada espécie separadamente.',
  },
  { type: 'heading', level: 2, text: 'Gênero Philodryas' },
  { type: 'species', scientificName: 'Philodryas olfersii' },
  { type: 'species', scientificName: 'Philodryas nattereri' },
  { type: 'species', scientificName: 'Philodryas patagoniensis' },
  { type: 'heading', level: 2, text: 'Gênero Thamnodynastes' },
  {
    type: 'text',
    text: 'O Gênero Thamnodynastes está distribuído por todo o Estado, tendo suas espécies encontradas tanto na Floresta Atlântica como na Caatinga. Os acidentes com serpentes deste gênero são raros, porém, podem causar hemorragia e necrose no local da picada. Abaixo, abordaremos as duas espécies que ocorrem na Paraíba.',
  },
  { type: 'species', scientificName: 'Thamnodynastes pallidus' },
  { type: 'species', scientificName: 'Thamnodynastes sertanejo' },
  { type: 'heading', level: 2, text: 'Gênero Dryopylax' },
  {
    type: 'text',
    text: 'As duas espécies do gênero Dryophylax que são abordadas, pertenciam anteriormente ao gênero Thamnodynastes, portanto é possível que estas espécies sejam reportadas como pertencentes ao gênero Thamnodynastes em fontes de informação mais antigas. Na Paraíba, duas espécies do gênero Dryophylax podem causar acidentes, embora estes sejam raros.',
  },
  { type: 'species', scientificName: 'Dryophylax phoenix' },
  { type: 'species', scientificName: 'Dryophylax almae' },
]
