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
pnpm dlx sv@0.12.8 create --template minimal --types ts --add tailwindcss="plugins:forms,typography" prettier eslint --install pnpm personalpage-svelte
```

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

## CMS Data

This project can load its page data from the headless CMS public API at runtime.

Set these environment variables on the Svelte app:

- `PUBLIC_HEADLESS_CMS_PUBLIC_BASE_URL`: the CMS public base URL, for example `http://localhost:8080/public`
- `PUBLIC_SITE_CONTENT_TYPE_SLUG`: content type slug that stores the page data, for example `site-page`
- `PUBLIC_SITE_CONTENT_ENTRY_SLUG`: published entry slug to load, for example `home`

The loader calls the CMS spec endpoint directly:

- `GET /content-types/{contentTypeSlug}/entries/{slug}`

The API response is expected to follow the CMS envelope shape and store the page JSON inside `data.data` or `data.entry.data`, depending on your response wrapper.
If the request fails or the env vars are missing, the app falls back to the local data in `src/lib/data.ts`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
