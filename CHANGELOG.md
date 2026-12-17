# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e versionamento
[SemVer](https://semver.org/lang/pt-BR/).

## [1.7.0] - 2026-12-19

Navegação, orientação e legibilidade.

### Adicionado

- **Busca global** (`/buscar`, ícone no cabeçalho): espécies do catálogo e trechos do guia, sem
  diferenciar acentos nem maiúsculas.
- **Botão voltar** no cabeçalho das telas de detalhe (espécie, avistamento, seções do guia e
  administração), com destino alternativo quando não há histórico.
- **Guia:** atalhos por espécie no topo das seções longas, botão "voltar ao topo", numeração nos
  botões Anterior/Próxima, destaque "Comece aqui" na primeira entrada do índice e "Em caso de
  acidente" na última. As imagens do guia são pré-carregadas para uso offline (respeitando o modo
  de economia de dados).
- **Moderadores:** contador de avistamentos pendentes no ícone do Perfil.
- Esqueletos de carregamento no catálogo, nas listas e nas páginas de detalhe.

### Alterado

- Vocabulário padronizado: "avistamentos" em todo o app (antes alternava com "registros") e
  "Aguardando identificação" por extenso; "Espécie não identificada" nas listas.
- Cabeçalho: "Entrar" virou ícone e o nome do app encolhe com reticências, sem quebrar em duas
  linhas.
- Legibilidade: texto secundário mais escuro (contraste de 3,3:1 para 4,7:1, acima do mínimo AA de
  4,5:1) e legendas maiores.

### Corrigido

- Política de Privacidade: dizia que avistamentos publicados poderiam ser mantidos de forma
  anônima após a exclusão da conta, mas a exclusão apaga tudo. O texto agora descreve o
  comportamento real.

## [1.6.0] - 2026-12-19

Navegação e primeiros contatos mais claros.

### Alterado

- **Capa do visitante** reconstruída em HTML: foto da cascavel do guia, título e descrição em texto
  real, ação principal "Como saber se uma cobra é peçonhenta?", atalhos para Socorros e Espécies,
  botão SAMU 192 e acesso a Entrar/Cadastrar. Removida a imagem antiga, que prometia identificar a
  cobra por foto, o que o app não faz.
- **Início:** "Espécies em destaque" agora mostra espécies do catálogo (a imagem de cada uma
  abre a página da espécie), sem repetir os registros que aparecem logo abaixo.
- **Explorar** com três abas: Espécies, Registros e Mapa (o mapa deixou de ser um botão isolado).
- **Cadastro de avistamento** reduzido de 7 para 4 etapas (Foto, Local, Animal, Revisão), com
  detalhes opcionais recolhidos e mensagem que informa o que falta preencher para avançar.
- Indicador de etapas: as etapas concluídas voltaram a ser visíveis.

## [1.5.1] - 2026-12-19

### Corrigido

- Catálogo do Explorar: títulos de família e gênero ficavam encostados nas laterais da tela; agora
  seguem a mesma margem dos cartões de espécie.

## [1.5.0] - 2026-12-19

Guia reestruturado para seguir o documento seção por seção.

### Adicionado

- **Guia** (`/guia`): índice e uma tela por seção do documento, na ordem original e com as mesmas
  figuras, legendas e mapas:
  1. Como saber se uma cobra é peçonhenta? (inclui o desenho de narina, olho e fosseta loreal)
  2. Serpentes de Importância Médica no Estado da Paraíba (família Viperidae, com cada espécie,
     suas fotos e o mapa de registros)
  3. Caudas dos gêneros da família Viperidae
  4. Família Elapidae (Corais Verdadeiras), com a comparação das cabeças
  5. Diferenciação entre Corais Verdadeiras e Falsas Corais
  6. Outras Espécies de importância Médica
  7. Como Evitar Acidentes Ofídicos e o que fazer em caso de acidente (picada)
- Títulos de espécie no guia abrem a página de registros da espécie.
- `tools/generate-guide.py` gera `src/content/guide.ts` a partir do documento (.docx).

### Alterado

- Navegação: Início, Guia, Registrar, Explorar e Perfil. "Socorros" passou para o cabeçalho, visível
  em todas as telas, e abre a última seção do guia (com o botão do SAMU).
- `/como-identificar`, `/o-que-fazer` e `/primeiros-socorros` redirecionam para as seções
  correspondentes do guia.
- O catálogo do Explorar usa os títulos de família e gênero do documento.

### Removido

- Páginas `HowToIdentify`, `WhatToDo` e `FirstAid` (substituídas pelo guia) e o conjunto de ícones
  de primeiros socorros.

## [1.4.0] - 2026-12-19

Conteúdo literal do guia técnico "É uma Cobra Peçonhenta?".

### Alterado

- Textos das 18 espécies, legendas das fotos, legendas dos mapas e das figuras, "Como identificar",
  "O que fazer" e "Primeiros socorros" passam a reproduzir o documento sem alterações, inclusive a
  grafia original (por exemplo "5 espécies de Jararacas" na introdução, "Verdaderia", "Dryopylax").
- Catálogo organizado como no guia: família, gênero e parágrafos de abertura de cada grupo.
- Página da espécie mostra a descrição completa, a legenda da foto e a legenda do mapa do guia.
- Colunas renomeadas: `species.photo_credit` para `photo_caption` e `species_photos.credit` para
  `caption`; nova coluna `species.distribution_map_caption`.
- Conteúdo em `src/content/guide.ts`, gerado a partir do documento.

### Removido

- Textos que não constam no guia: resumos de habitat, identificação e regiões, dicas e avisos extras
  em "Como identificar", "O que fazer" e "Primeiros socorros" (cartões de passos, aviso de picada e
  botões de navegação) e o rodapé de fonte. Mantidos por decisão do produto: botão do SAMU,
  contadores de registros e selo de classificação.

### Banco

- Migração `20261219_guia_literal.sql`.

## [1.3.0] - 2026-12-18

LGPD, paginação, administração de espécies e organização do código.

### Adicionado

- **LGPD:** em Perfil > Meus dados, o usuário baixa uma cópia dos próprios dados (JSON) e exclui a
  conta. A exclusão roda na Edge Function `delete-account`, apaga registros, fotos e perfil e
  recusa a exclusão do único administrador ativo.
- "Carregar mais" na Home, no Explorar e nas listas de aprovados, removidos e denúncias do admin.
- Administração de espécies: crédito da foto, mapa de ocorrência e galeria de fotos adicionais
  (cada uma com crédito), com envio comprimido em WebP.

### Alterado

- `RegisterSighting` (590 linhas) dividido em `pages/register/` (formulário, gravação, etapas e
  assistente), com nomes legíveis no lugar de abreviações.
- `Profile` e `SpeciesManagement` divididos em componentes (`pages/profile/`, `pages/species-admin/`).
- Opções de formulário centralizadas em `lib/options.ts`; `ChoiceChips` e `Field` compartilhados.
- Estilos inline: de 324 para 144 ocorrências, substituídos por classes utilitárias e por classes
  por componente. As telas foram comparadas com capturas de referência (diferença de 1 a 2 px).

### Banco

- Colunas de autoria de moderação (`actor_id`, `reviewed_by`, `identified_by`, `resolved_by`,
  `updated_by`) passam a aceitar nulo; o histórico é mantido quando o autor é excluído.
- Removidas as tabelas sem uso `first_aid_info` e `species_backup_20261216`.
- Migração `20261218_lgpd_e_limpeza.sql`.

### Pendências

- Cerca de 140 estilos inline restantes são ajustes únicos de componentes.
- A exclusão de conta ainda não foi exercitada ponta a ponta em produção.

## [1.2.0] - 2026-12-17

Endurecimento de segurança, desempenho e organização do código.

### Segurança

- **Corrigido escalonamento de privilégio:** qualquer usuário logado podia se promover a administrador
  alterando o próprio `is_admin`. O banco agora só permite que administradores alterem `role`,
  `is_admin` e `active`.
- Não é possível rebaixar, desativar ou excluir o último administrador ativo; a tela de usuários
  bloqueia a própria conta.
- Funções de permissão movidas para o schema `private` (fora da API REST/RPC).
- Políticas RLS reescritas com `(select auth.uid())`; contas desativadas não criam registros nem
  denúncias.
- Storage: limite de tamanho e tipos permitidos por bucket, envio restrito à pasta do usuário e
  sem listagem pública de arquivos.
- Cabeçalhos HTTP: CSP, HSTS, `X-Frame-Options`, `Permissions-Policy` e `noindex` em `/admin`.
- Rotas `/admin` exigem papel (moderador/admin); sem permissão, a resposta é a página 404.
- Conta desativada perde a sessão ao entrar; senha mínima de 8 caracteres no cadastro.

### Desempenho

- Imagens em WebP com miniaturas nas listas: 6,5 MB para 3,4 MB; capa da Home de 1,9 MB para 121 KB.
- Pré-cache do PWA de 3,5 MB para 1,7 MB; cache em runtime para imagens e fontes.
- Fontes servidas localmente (sem Google Fonts).
- Consultas com colunas explícitas e limite de 100 registros; detalhe da espécie com uma única
  busca; índice parcial para registros aprovados; 30 alertas de initplan resolvidos.

### Alterado

- `Admin.tsx` (1251 linhas) dividido em módulos por aba em `pages/admin/`.
- `useFetch` e `lib/queries.ts` substituem carregamentos repetidos; lint sem avisos.
- Código morto removido (trigger de localização duplicado, funções RPC sem uso).

### Banco

- Migrações `20261217_seguranca_e_desempenho.sql` e `20261217_protege_ultimo_admin.sql`.

## [1.1.0] - 2026-12-16

Catálogo e conteúdo educativo transcritos do guia técnico "É uma Cobra Peçonhenta?".

### Adicionado

- 13 espécies ao catálogo, totalizando as 15 espécies de risco e as 3 falsas corais do guia.
- Fotos locais com crédito do autor e mapa de ocorrência por espécie (`public/species/`).
- Colunas `species.photo_credit`, `species.distribution_map_url` e `species_photos.credit`.
- Desenhos e comparações do guia em "Como identificar uma cobra?" (`public/identificacao/`).
- Migração `supabase/migrations/20261216_guia_serpentes_paraiba.sql`, com backup do catálogo
  anterior em `species_backup_20261216`.

### Alterado

- Textos de espécies, "Como identificar", "O que fazer" e "Primeiros socorros" seguem o texto do
  guia (apenas erros de digitação corrigidos). Nomes populares conforme o documento.
- `Lachesis muta` passou a `Lachesis rhombeata`; `Crotalus durissus cascavella`, a
  `Crotalus durissus`.
- Primeiros socorros: removidos sintomas, "fotografar à distância", "não cortar" e "não sugar",
  que não constam no guia; a tabela `first_aid_info` deixou de ser exibida.
- Seis espécies fora do guia (jiboia, muçurana, falsa-coral _E. aesculapii_, cobra-d'água,
  cobra-cipó _O. aeneus_, caninana) foram desativadas; reativáveis no admin.

### Pendências

- Campos de crédito e mapa ainda não editáveis no painel admin.

## [1.0.0] - 2026-12-15

Primeira versão estável. Consolida o MVP e a auditoria técnica.

### Adicionado

- `README.md` com stack, estrutura, variáveis de ambiente e fluxo de trabalho.
- `.env.example`, Prettier (`npm run format`) e scripts `typecheck` e `format:check`.
- Edge Functions de notificação push versionadas em `supabase/functions/`.

### Alterado

- Dependências atualizadas; vulnerabilidades das dependências de produção zeradas
  (cadeia `@vercel/functions` → `zod`).
- Painel admin: gráficos (Recharts) movidos para `pages/admin/StatsPanel`, carregado sob demanda.
  O chunk do Admin caiu de ~426 kB para ~29 kB.
- Autenticação dividida em `auth-context.ts`, `AuthContext.tsx` (provider) e `useAuth.ts`.
- `formatSightingDateTime` movido para `lib/format.ts`.
- `vite.config.ts` e `middleware.ts` reescritos de forma legível; código formatado com Prettier.

### Segurança

- `.env` e `.env.production` removidos do controle de versão (variáveis agora na Vercel).
- `middleware.ts` deixou de embutir a URL e a chave do Supabase; lê das variáveis de ambiente.

### Pendências conhecidas

- Migrar estilos inline (`style={{…}}`) para classes CSS.
- Extrair um hook de carregamento de dados (avisos `set-state-in-effect` do lint).
- Dividir `pages/Admin.tsx` em um módulo por aba.
- Exportar o esquema do banco para `supabase/migrations/`.
