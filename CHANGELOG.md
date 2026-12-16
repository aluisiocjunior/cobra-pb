# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e versionamento
[SemVer](https://semver.org/lang/pt-BR/).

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
