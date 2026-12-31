# Components

All application UI is implemented with Angular standalone components under `src/app/components/`. Routed page components are selected by the table in `src/app/app.routes.ts`; the shared header remains in the root shell for all routes.

## Shared shell

### Header

`header/` provides the primary site navigation, responsive Bootstrap menu, and light/dark theme controls. The header is in normal page flow rather than fixed to the viewport. Its menu groups Experience and Recognitions under **Work**, Academics and About Me under **Education**, and links directly to Projects. The **Blog** dropdown contains an “All Blogs” link plus category links populated from the blog service's sorted category stream.

The “All Blogs” label routes to `/blog`, which currently selects the first sorted category rather than displaying posts across every category. The category links navigate to `/blog/:category`. The small-screen theme toggle sits outside the collapsible navigation beside the menu button; on wide screens it appears in the navigation. The theme button's accessible label and icon indicate the theme that will be activated, and the logo asset follows the current theme. Bootstrap's collapse and dropdown data attributes provide the menu interactions.

## Routed pages

### Home

`home/` renders the portfolio introduction and social links. The page is primarily template-driven; social link hover states control the associated presentation.

### About Me

`about-me/` presents the profile image and personal introduction/interests content. Its current content is static in the component template.

### Academics

`academics/` presents certification and education history. The current page content is static in its template.

### Projects

`projects/` presents project cards and external repository links. Project content is currently authored in the template rather than loaded from a service.

### Recognitions

`recognitions/` presents awards and recognition imagery in a Bootstrap carousel with slide captions and navigation controls.

### Experience

`experience/` requests work-experience data through `WorkExperienceService` and renders an `ExperienceCardComponent` for each entry. Each card displays the employer, role, dates, technologies, and responsibilities. After view checks, the card measures the gap between the end-year label's bottom and the start-year label's top to size the connecting timeline line; it clamps negative or non-finite heights to zero and only updates the bound height when it changes. See [data-and-services.md](data-and-services.md) for the loading and type flow.

### Blog

`blog/` provides category filtering and search across blog titles and descriptions. It obtains blog data and categories from `BlogService`; the route may include a category segment. Search is case-insensitive and matches title or description within the selected category. Selecting a category in the page filters locally without changing the route, and the search term is retained when the category changes. A route category with no exact match displays the empty state. A category-specific card is rendered by `blog-card/` and opens the configured external link in a new tab.

## Reusable components

### Experience card

`experience-card/` accepts one work-experience object and renders its details and timeline. It is used by the Experience page, not registered as a route itself.

### Blog card

`blog-card/` accepts a blog entry and displays its summary and external full-article link. It is used by the Blog page.

## Component conventions

- Keep page-specific presentation in each component's HTML and CSS files.
- Prefer Angular bindings, services, and native DOM APIs over jQuery for component behavior.
- Use shared services for cross-component state or data rather than direct component-to-component DOM manipulation.
- Preserve responsive layouts and accessibility labels when editing navigation, controls, or interactive elements.
