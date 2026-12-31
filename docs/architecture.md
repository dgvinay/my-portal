# Application architecture

## Overview

The site is a single-page portfolio implemented with Angular 17 standalone
components and TypeScript. Angular Router selects the page displayed beneath
the shared header. The app is configured for server-side rendering (SSR),
prerendering, and client hydration.

## Source layout

```text
src/
  main.ts                    Browser bootstrap
  main.server.ts             Server bootstrap
  app/
    app.component.*          Shared shell: header and router outlet
    app.config*.ts            Browser and SSR providers
    app.routes.ts             Route-to-component map
    components/               Page and reusable UI components
    services/                 Theme and work-experience services
    models/                   Work-experience model classes
    interfaces/               Work-experience contracts
    data/                     Data files outside Angular's configured assets
  assets/
    data/work-experiences.json Runtime work-experience JSON asset
    images/                    Site and recognition images
tests/
  application.spec.ts         Consolidated unit-test suite
```

Angular's configured asset directory is `src/assets`. The work-experience
service requests `assets/data/work-experiences.json`, which maps to
`src/assets/data/work-experiences.json` in the served app.

## Routes and pages

| Path | Page | Responsibility |
| --- | --- | --- |
| `/` | Home | Introductory profile and social links with animated tooltips |
| `/experience` | Experience | Loads experience entries and renders an experience card for each |
| `/academics` | Academics | Education content |
| `/recognitions` | Recognitions | Recognition and award content |
| `/about-me` | About Me | Personal profile content |
| `/projects` | Projects | Project summaries and technology tags |

`src/app/app.component.html` owns the shared shell: `app-header` and
`router-outlet`. Page routes and browser document titles are defined in
`src/app/app.routes.ts`.

## Data flow

The experience page injects `WorkExperienceService`. The service issues an
HTTP GET for `assets/data/work-experiences.json`, maps its lower-camel-case
JSON fields into `WorkExperience` instances, and returns a
`WorkExperienceList`. `ExperienceComponent` stores that list and passes each
entry to `ExperienceCardComponent` through its `exp` input. The card displays
the company, role, dates, responsibilities, and technology stack.

When editing work-experience content, update the runtime asset
`src/assets/data/work-experiences.json` and preserve the JSON shape expected
by the service:

- `companyName`, `designation`, `duration`
- `startYear`, `endYear`
- `technologyStack` (string array)
- `responsibilities` (string array)

## Theme and responsive UI

`ThemeService` keeps the current `light` or `dark` theme in a `BehaviorSubject`.
In a browser, it reads and writes the `theme-mode` local-storage key, sets
`data-theme` on the root element, and applies document colors. It avoids
browser APIs during server rendering. `HeaderComponent` subscribes to the
theme stream, chooses the matching logo, and delegates toggle actions to the
service. Global theme variables are in `src/styles.css`.

The shared header has separate responsive layouts for desktop and small
screens. Keep the small-screen theme toggle visible outside the collapsible
navigation and avoid making the expanded menu cover page content.

## Rendering and dependencies

`src/app/app.config.ts` provides routing, `HttpClient`, hydration, and
animations. `src/app/app.config.server.ts` adds server rendering providers.
The Angular application builder is configured in `angular.json` to prerender
and use `server.ts` as its Express SSR entry. Bootstrap and Font Awesome are
loaded from CDN styles in `src/index.html`.
