# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e versionamento
[SemVer](https://semver.org/lang/pt-BR/).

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
- Popular a tabela `municipios_pb`.
