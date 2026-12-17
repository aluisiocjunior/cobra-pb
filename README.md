# É uma cobra venenosa?

PWA colaborativo para registro, identificação e consulta de serpentes da Paraíba. Reúne um catálogo
de espécies com ocorrência validada no estado, um mapa de avistamentos aprovados e orientações de
segurança e primeiros socorros.

**Produção:** https://e-uma-cobra-venenosa.vercel.app

## Stack

| Camada     | Tecnologia                                                         |
| ---------- | ------------------------------------------------------------------ |
| Frontend   | React 19, TypeScript, Vite, React Router                           |
| Mapa       | Leaflet, react-leaflet, leaflet.markercluster                      |
| PWA        | vite-plugin-pwa (`injectManifest`), Workbox, Web Push (VAPID)      |
| Backend    | Supabase: PostgreSQL com RLS, Auth, Storage, Edge Functions (Deno) |
| Hospedagem | Vercel (deploy automático a cada push na `main`)                   |
| Qualidade  | oxlint, Prettier, `tsc` em modo estrito                            |

## Começando

```bash
npm ci
cp .env.example .env.local   # preencha com as chaves do projeto Supabase
npm run dev
```

Requer Node 20 ou superior.

| Script              | Função                                |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento           |
| `npm run build`     | Checagem de tipos + build de produção |
| `npm run typecheck` | Apenas checagem de tipos              |
| `npm run lint`      | Lint (oxlint)                         |
| `npm run format`    | Formata o código (Prettier)           |

## Estrutura

```
src/
  components/     Componentes reutilizáveis (NavBar, PhotoUploader, SpeciesStamp…)
  context/        Autenticação: auth-context.ts, AuthContext.tsx (provider), useAuth.ts
  content/        Conteúdo do guia técnico transcrito do documento (guide.ts, gerado)
  lib/            Cliente Supabase, consultas (queries.ts), useFetch, tipos, formatação, push
  pages/          Uma rota por arquivo; subpastas agrupam as partes de cada tela:
                  admin/ (abas do painel), profile/, register/ (assistente) e species-admin/
  sw.ts           Service worker (cache offline e push)
middleware.ts     Edge Middleware: meta tags Open Graph para bots em /registro/:id
supabase/
  functions/      Edge Functions versionadas (notificações push e exclusão de conta)
```

## Guia técnico

O conteúdo do guia vem de um documento Word e é gerado, não digitado:

```bash
pip install lxml pillow
python3 tools/generate-guide.py caminho/do/guia.docx
npx prettier --write src/content/guide.ts
```

O script preserva texto, ordem, títulos e legendas e associa cada imagem do documento ao arquivo
publicado em `public/species` ou `public/identificacao`.

## Domínio

- **Papéis:** visitante, usuário, moderador, administrador. Permissões aplicadas por RLS no banco.
- **Fluxo de um registro:** `aguardando_revisao` → `em_revisao` → `correcao_solicitada` /
  `revisao_especialista` → `aprovado` | `rejeitado`.
- **Identificação:** a espécie _sugerida_ pelo usuário é separada da espécie _confirmada_ por
  moderador/especialista. A classificação (peçonhenta ou não) vem sempre da espécie confirmada.
- **Acesso:** `/admin` exige moderador ou administrador e `/admin/especies` exige administrador. A
  proteção real está nas políticas RLS; a rota apenas esconde a área de quem não tem permissão.
- **Privacidade:** coordenadas exatas ficam protegidas; o mapa público usa a localização aproximada
  (visão `sightings_public`). Telefone só é exibido a usuários autenticados e com autorização.

## Variáveis de ambiente

| Variável                 | Uso                                        |
| ------------------------ | ------------------------------------------ |
| `VITE_SUPABASE_URL`      | URL do projeto Supabase                    |
| `VITE_SUPABASE_ANON_KEY` | Chave anônima (pública, protegida por RLS) |
| `VITE_VAPID_PUBLIC_KEY`  | Chave pública VAPID para Web Push          |

Em produção ficam configuradas no projeto da Vercel. A chave privada VAPID fica somente na tabela
`app_secrets` do Supabase, lida pelas Edge Functions.

## Fluxo de trabalho

- Desenvolvimento na `main` com commits no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/)
  (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
- Cada push na `main` gera um deploy de produção; branches e PRs geram previews.
- Versões marcadas com tags `vX.Y.Z`; o histórico de mudanças está em [CHANGELOG.md](CHANGELOG.md).
- Antes de abrir PR: `npm run typecheck && npm run lint && npm run build`.
