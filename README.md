# my-portal

Personal portfolio website for Vinay Dandinashivara, built with Angular 17,
standalone components, and server-side rendering. It includes profile,
experience, academics, recognitions, projects, and blog pages with responsive
navigation and a persisted light/dark theme.

[![Portal Deployment](https://github.com/dgvinay/my-portal/actions/workflows/main.yml/badge.svg?branch=main)](https://github.com/dgvinay/my-portal/actions/workflows/main.yml)

## Run locally

Install the locked dependencies and start the Angular development server:

```bash
npm ci
npm start
```

The site is served at `http://localhost:4200`. To create a production build:

```bash
npm run build
```

To serve the built application with SSR:

```bash
npm run serve:ssr:my-portal
```

The SSR server listens on port `4000` by default; set `PORT` to use another
port. Run the unit test suite with `npm test`. It uses Angular's Karma builder
and ChromeHeadless.

## Application

The portfolio includes a home page and sections for work experience,
academics, recognitions, about me, projects, and blog posts. Work experience
and blogs are loaded from JSON files under `src/assets/data/`. The header
provides responsive navigation, blog category links, and a persisted
light/dark theme toggle. The Blog page supports an all-categories view,
category filtering, and case-insensitive search by title or description.

The application uses Angular standalone components, routing, and SSR with
client hydration. Bootstrap and Font Awesome styles are loaded from CDNs in
`src/index.html`. Angular UI logic should use templates, bindings, services,
and native DOM APIs rather than jQuery.

## Agentic AI

Agentic AI is used as a development aid for repository maintenance; it is not
a feature running in the portfolio website. Coding agents should follow
[`.github/copilot-instructions.md`](.github/copilot-instructions.md), read the
relevant [technical documentation](docs/README.md), and update `docs/` in the
same change whenever application code, behavior, data, assets, or
configuration changes.

## Documentation

- [Technical documentation index](docs/README.md)
- [Architecture and routes](docs/architecture.md)
- [Components](docs/components.md)
- [Data and services](docs/data-and-services.md)
- [Development and testing](docs/development.md)
- [Agentic AI workflow](docs/agentic-ai.md)
