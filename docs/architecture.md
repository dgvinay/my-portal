# Application Architecture

## Overview

This repository contains a portfolio website built with Angular 17 and standalone components. The application is organized around routed page components, shared services for data and theme state, and static JSON files served from the assets directory.

## Application bootstrap and shell

- `src/main.ts` bootstraps the standalone `AppComponent` with `appConfig`.
- `src/app/app.component.html` keeps the shared header visible and renders the active page through Angular's `router-outlet`.
- `src/app/app.config.ts` provides the route table, `HttpClient`, client hydration, and animations.
- `src/app/app.routes.ts` maps URLs to page components and browser document titles.

The current routes are:

| Path | Page |
| --- | --- |
| `/` | Home |
| `/experience` | Work experience |
| `/academics` | Academics |
| `/recognitions` | Recognitions |
| `/about-me` | About Me |
| `/projects` | Projects |
| `/blog` | Blog (initially selects the first available category) |
| `/blog/:category` | Blog filtered to a category |

The route table does not currently define a wildcard or not-found page.

## Runtime flow

1. Angular bootstraps the application and installs the shared providers.
2. The root shell renders the header and the router outlet.
3. The router creates the matching standalone page component.
4. Data-backed pages use services to fetch JSON assets through `HttpClient`; the service maps or publishes the data for the component and its template.
5. The theme service publishes theme changes and updates the document theme in the browser.

## Rendering and hosting

The project is configured for server-side rendering and prerendering. `src/main.server.ts` and `src/app/app.config.server.ts` provide the server bootstrap; `server.ts` uses Express and Angular's server rendering engine. Build settings in `angular.json` enable prerendering and copy `src/assets` into the built application. See the scripts in `package.json` for local development, build, tests, and serving the generated SSR output.

## Styling and UI libraries

Global theme variables, shared element styles, and transitions are defined in `src/styles.css`. Component-specific stylesheets handle page and component layouts. The UI uses Bootstrap classes and responsive conventions; Bootstrap and Font Awesome are loaded in `src/index.html`. Theme-specific colors are applied through CSS custom properties and the root `data-theme` attribute.

## Source layout

- `src/app/components/` — routed pages and reusable UI components.
- `src/app/services/` — blog data, work-experience data, and theme state.
- `src/app/interfaces/` — TypeScript contracts for JSON-backed data.
- `src/app/models/` — work-experience model classes.
- `src/assets/data/` — JSON files fetched by application services.
- `src/assets/images/` — logos, profile imagery, recognitions, and other static images.
- `tests/application.spec.ts` — consolidated Angular/Karma unit-test suite.
- `docs/` — application and development documentation.

The Angular work-experience service requests `assets/data/work-experiences.json`,
which maps to `src/assets/data/work-experiences.json` in the served app. The
similarly named file under `src/app/data/` is not the runtime source.

For component responsibilities, see [components.md](components.md). For data
flow and service contracts, see [data-and-services.md](data-and-services.md).
The full documentation index is [README.md](README.md), with local setup and
test guidance in [development.md](development.md) and agent guidance in
[agentic-ai.md](agentic-ai.md).
