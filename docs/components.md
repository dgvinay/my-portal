# Components

All application UI is implemented with Angular standalone components under `src/app/components/`. Routed page components are selected by the table in `src/app/app.routes.ts`; the shared header remains in the root shell for all routes.

## Shared shell

### Header

`header/` provides the primary site navigation, responsive Bootstrap menu, and light/dark theme controls. The navigation groups work and education pages, links to projects, and provides a Blog dropdown populated from the blog service's category stream. The small-screen theme toggle is outside the collapsible navigation so it remains available when the menu is closed. The logo asset changes with the active theme.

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

`experience/` requests work-experience data through `WorkExperienceService` and renders an `ExperienceCardComponent` for each entry. Each card displays the employer, role, dates, technologies, and responsibilities. The card measures its year labels to size the connecting timeline line. See [data-and-services.md](data-and-services.md) for the loading and type flow.

### Blog

`blog/` provides category filtering and search across blog titles and descriptions. It obtains blog data and categories from `BlogService`; the route may include a category segment. A category-specific card is rendered by `blog-card/` and links to the full post externally.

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
