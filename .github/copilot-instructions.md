# Copilot Instructions for my-portal

## Project overview

- This repository contains a personal portfolio website.
- The application uses Angular 17, TypeScript, standalone components, routing, and Angular SSR.
- `src/app` contains the application; `tests/application.spec.ts` is the consolidated unit-test suite.
- `docs/` contains the technical documentation for the application.

## Required documentation updates

Every change to application code or behavior must include a corresponding
update under `docs/` in the same change. This includes changes to components,
templates, styles, routes, services, data/assets, application configuration,
or build/test configuration. Update the document that describes the affected
area; add or restructure documentation when a new application area is
introduced. Keep documented paths, commands, route behavior, and data sources
consistent with the implementation.

Update the root README when developer setup, user-facing usage, or the role of
AI agents changes. A README edit does not replace the required technical-doc
update under `docs/`.

Before editing, read the relevant documentation linked from
[`docs/README.md`](../docs/README.md). When implementation and documentation
disagree, verify the code and update the documentation as part of the change.

## Implementation conventions

- Use Angular templates, bindings, services, and native DOM APIs.
- Do not use jQuery for Angular component logic.
- Preserve theme persistence across reloads and keep browser-only APIs safe
  for server rendering.
- Keep layouts responsive and accessible, including the header behavior on
  small screens.
- Follow the repository's strict TypeScript configuration and existing
  component patterns.

## Development and validation

Use the scripts declared in `package.json`:

```bash
npm ci
npm start
npm run build
npm test
```

The test target discovers specs under `tests/`. Run the targeted validation
appropriate to the change, then run the production build and test suite when
feasible. Report environment limitations accurately; do not describe an
unexecuted check as passing.

See [`docs/development.md`](../docs/development.md) for workflow details and
[`docs/agentic-ai.md`](../docs/agentic-ai.md) for agent expectations.
