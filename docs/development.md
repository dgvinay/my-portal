# Development and testing

## Requirements and setup

Use a Node.js version compatible with the Angular 17 toolchain and the npm
version available in the environment. Install the exact lockfile dependencies
from the repository root:

```bash
npm ci
```

## Common commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Angular development server (usually `http://localhost:4200`) |
| `npm run build` | Create the production browser and server build, including prerendering |
| `npm run watch` | Rebuild continuously using the development configuration |
| `npm test` | Run the Angular Karma/Jasmine unit tests |
| `npm run serve:ssr:my-portal` | Serve the built SSR application; defaults to port `4000` or uses `PORT` |

Build before starting the SSR server:

```bash
npm run build
npm run serve:ssr:my-portal
```

## Where to make changes

- Page routes and titles: `src/app/app.routes.ts`
- Shared shell: `src/app/app.component.*`
- Navigation and theme toggle: `src/app/components/header/`
- Page UI: the corresponding directory under `src/app/components/`
- Theme persistence and document theme application: `src/app/services/theme.service.ts`
- Experience loading/mapping: `src/app/services/work-experience.service.ts`
- Experience content served to the app: `src/assets/data/work-experiences.json`
- Global styles and theme variables: `src/styles.css`

Use Angular component state, bindings, services, and native DOM APIs. Do not
add jQuery-based DOM manipulation to component logic. Keep browser-only APIs
guarded so SSR can render without `window`, `document`, or `localStorage`
accesses from server-side code paths.

## Tests and verification

Angular's test target in `angular.json` discovers specs under `tests/`; the
consolidated suite is `tests/application.spec.ts`, with focused component and
service specs also stored in that directory. Keep all `*.spec.ts` files under
`tests/`, outside `src`, so application compilation does not include specs.
Coverage includes the app shell, navigation/header, page components, blog
category routes and all-post filtering, blog cards and service data, experience
rendering and data mapping, theme behavior, model defaults, and route
configuration.

Run:

```bash
npm test
```

The Karma builder needs ChromeHeadless to execute browser tests. In
environments where the browser cannot launch, use
`npx tsc -p tsconfig.spec.json --noEmit` to check the spec TypeScript, and
report that this does not replace execution of the browser tests. Also run
`npm run build` for application changes when feasible.
