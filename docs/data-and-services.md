# Data and Services

## Blog data

`BlogService` loads `src/assets/data/blogs.json` with Angular `HttpClient`. It stores the fetched blog list and publishes sorted, unique categories through `categories$`. It also exposes the list and exact-category filtering methods used by the Blog page. `Blog` and `BlogList` contracts are declared in `src/app/interfaces/blog.ts`.

The header subscribes to the category stream to construct its Blog dropdown. The Blog page uses the same service for category selection and search. Search is applied locally to the selected category's titles and descriptions. The `/blog` route selects the first available sorted category; it is not currently an all-categories listing. If fetching the JSON fails, the service logs the error and retains its initial empty list; it does not currently expose an error state.

## Work-experience data

`WorkExperienceService` fetches `src/assets/data/work-experiences.json`. It maps the returned entries into `WorkExperience` model instances and returns a `WorkExperienceList` through the `IWorkExperienceList` contract. The Experience page subscribes to that result and passes each entry to an experience card.

- `src/app/interfaces/work-experience.ts` defines the experience record shape.
- `src/app/interfaces/work-experience-list.array.ts` defines the list contract.
- `src/app/models/work-experience.ts` and `src/app/models/work-experience-list.ts` define the model classes.

A similarly named file exists at `src/app/data/work-experiences.json`, but the active service fetches the copy under `src/assets/data/`.

## Theme state

`ThemeService` owns light/dark theme state in a `BehaviorSubject` and exposes `theme$` for consumers. It reads and writes the `theme-mode` local-storage key in the browser, defaults to dark when no valid preference exists, and applies the `data-theme` attribute and body colors. Browser-only operations are guarded so the service can be instantiated during server rendering. The Header component subscribes to the theme stream and calls the service to toggle themes; global CSS variables in `src/styles.css` style the page.

## Adding or changing data

1. Update the JSON under `src/assets/data/` that the relevant service fetches.
2. Keep the JSON fields aligned with the corresponding interface and model mapping.
3. Update templates or service logic if the data shape or display behavior changes.
4. Add or update unit tests for the service and the page/component that consumes it.

## Tests

Unit tests are configured through Angular's Karma builder and stored under `tests/` (with some component-local specs under `src/app/`). Run the project's `npm test` script to launch the test runner. Test setup for components that inject services should provide mocks for those dependencies when practical.
