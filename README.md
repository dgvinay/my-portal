# my-portal

My portfolio website, built with Angular, Bootstrap, and Font Awesome. It includes profile, experience, academics, recognitions, projects, and blog pages, with responsive navigation and light/dark themes.

## Documentation

Architecture and feature references are in the sibling `docs/` directory:

- [Application architecture](docs/architecture.md) — bootstrap, routes, rendering, styling, and repository layout.
- [Components](docs/components.md) — routed pages, shared shell, and reusable UI components.
- [Data and services](docs/data-and-services.md) — JSON data sources, service responsibilities, and type flow.

## Development

Install dependencies with `npm install`, then use these scripts:

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Angular development server. |
| `npm run build` | Build the application, including its configured prerender output. |
| `npm test` | Run the Karma unit-test suite. |
| `npm run watch` | Rebuild when source files change. |

The application uses Angular standalone components. Keep UI behavior in Angular templates, services, and native DOM APIs rather than adding jQuery-based component logic.

#### Note on jQuery
- This project avoids using jQuery for Angular component logic.
- Use Angular templates, services, and native DOM APIs instead of jQuery-based DOM manipulation.

#### Build Status
[![Portal Deployment](https://github.com/dgvinay/my-portal/actions/workflows/main.yml/badge.svg?branch=main)](https://github.com/dgvinay/my-portal/actions/workflows/main.yml)
