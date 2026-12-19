# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
pnpm dlx sv@0.16.3 create --template minimal --types ts --add prettier eslint vitest="usages:unit,component" playwright tailwindcss="plugins:typography,forms" sveltekit-adapter="adapter:node" drizzle="database:postgresql+postgresql:postgres.js+docker:yes" better-auth="demo:github,password" paraglide="languageTags:en, pt-br+demo:yes" --install pnpm boilerplate
```

## Versões e upgrade (dez/2026)

Atualizado com `sv migrate sveltekit-3` (sv 1.11.0) e conferido contra um projeto novo do
`sv create` com os mesmos add-ons.

- Node 26.15.1 (LTS ativa) e pnpm 12.30.1, fixos no `mise.toml` e no `devEngines`.
- SvelteKit 3, adapter-node 6, Svelte 5.61, Vite 8.4, Vitest 5, Paraglide 3, Better Auth 1.7
  (o CLI agora é o pacote `auth`; o `@better-auth/cli` foi descontinuado), postgres.js 4.
- TypeScript fica na 6.0: o `typescript-eslint` ainda não aceita a 7.
- `pnpm check` e `pnpm lint` compilam as mensagens do Paraglide antes (`pnpm i18n:compile`),
  porque `src/lib/paraglide` é gerado e não vai para o git.
- Postgres do `compose.yaml` fixo em `postgres:19.0` com digest. Um volume `pgdata` de outra
  versão major não sobe: faça dump e restore antes de trocar.
- O adapter-node ignora o `ORIGIN`; ele continua sendo o `baseURL` do Better Auth. Atrás de
  um proxy que não repassa o host, configure `paths.origin` no `sveltekit({...})` do
  `vite.config.ts`.
- Sem kit visual pronto: o shadcn-svelte (com o tema neutro, `cn()`, Phosphor e JetBrains Mono)
  saiu em dez/2026. Cada jogo define a própria direção visual e os próprios componentes sobre
  os tokens dele; kit só com pedido explícito.
- Redirect para fora do app exige `{ external: [...] }` (ex.: o login com GitHub).
- Override restrito no `pnpm-workspace.yaml`: `postcss-selector-parser` 6.1.6 para a
  `@tailwindcss/typography`. Remover quando ela aceitar >= 6.1.5.

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
