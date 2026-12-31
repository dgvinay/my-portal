# Agentic AI workflow

## Runtime versus development use

This portfolio website does not run an AI agent or autonomous workflow as
part of its user-facing application. References to AI engineering in portfolio
content describe professional experience, not a feature of this website.

Agentic AI may be used as a repository development assistant: it can inspect
code, propose and implement scoped changes, add or update tests, and maintain
documentation. The signed-in human remains responsible for review, approval,
and decisions that require product intent or repository access.

## Required workflow for coding agents

Documentation updates are mandatory for all coding agents, whether they run
locally or in the cloud. Whenever an agent changes application code or
behavior, it must update the relevant `docs/` pages and any other applicable
project documents in the same change. This is a completion requirement, not
optional follow-up work: do not mark the code change complete or submit it
without the corresponding documentation updates.

1. Read the root README, these instructions, and the relevant pages linked from
   [`docs/README.md`](README.md) before changing application behavior.
2. Verify the existing implementation and follow the Angular standalone
   component, service, routing, SSR, and styling patterns.
3. Implement a focused change and add or update its tests in
   `tests/application.spec.ts` when behavior changes.
4. Update the relevant file under `docs/` and any other applicable project
   documents in the same change whenever application code, behavior, data,
   assets, or configuration changes. Keep the root README current when setup,
   user-facing usage, or agent responsibilities change.
5. Run the most relevant type check, test, or build. Clearly state checks that
   were blocked by the environment instead of claiming they passed.

Agents must not introduce jQuery into Angular component logic. Prefer
templates, data binding, typed services, and native DOM APIs. Preserve
light/dark theme persistence and SSR safety, responsive navigation behavior,
and accessibility when touching related UI.
