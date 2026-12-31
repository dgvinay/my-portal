# Data and Services

## Blog data

`BlogService` loads `src/assets/data/blogs.json` with Angular `HttpClient`. It stores the fetched blog list in the source JSON order and publishes sorted, unique categories through `categories$`. It also exposes the list and exact-category filtering methods used by the Blog page. `Blog` and `BlogList` contracts are declared in `src/app/interfaces/blog.ts`; each `Blog` has `id`, `category`, `title`, `description`, and `link` fields.

The header subscribes to the category stream to construct its Blog dropdown. The menu's “All Blogs” link navigates to `/blog`, but this route selects the first available sorted category; it is not an all-categories listing. `/blog/:category` requests an exact category match. The Blog page's category controls filter locally without changing the route. Search is a case-insensitive substring match against titles and descriptions within the selected category; the search term remains when switching categories. Blog cards render the title and description and open the entry's `link` in a new browser tab. The current sample data has five entries across `.NET`, AWS, and TypeScript categories, and their links currently point to `https://blog.com` as placeholders.

The service starts loading when constructed. Its category subject initially emits an empty list; the Blog component clears its loading flag on that initial emission, before the HTTP request completes. A fetch failure is logged by the service and leaves the list empty without a separate error state, so the page can show its “No blogs found” empty state rather than a distinct loading or error message.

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
