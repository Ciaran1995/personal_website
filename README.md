# Personal Website

Development of my personal website. Mostly aimed at providing another source of professional information about me but with some extra features and more informal/personal touches.

## Site Location
When completed the site will be found at [https://ciaranmcdonnell.com/](ciaranmcdonnell.com) which has a placeholder page for now.

## Development Details
### Frontend 
The frontend is a single-page application built with [React](https://react.dev/) and written in TypeScript. Client-side routing between pages (Home, About, CV, Projects, Certificates, Contact) is handled by [React Router](https://reactrouter.com/).

The project uses [Vite](https://vite.dev/) as its build tool.

Useful scripts: `npm run dev` (local server), `npm run build`, `npm run lint` and `npm test` ([Vitest](https://vitest.dev/) + React Testing Library).

#### Project structure
```
src/
  app/          App and route table (routes are generated from data/navigation.ts)
  layout/       Site frame: header, nav, mobile menu, theme toggle, footer
  components/
    ui/         Generic building blocks (Button, Card, Section, Tag, Timeline, ...)
    <page>/     Page-specific sections (home, about, cv, projects, certificates, contact)
  pages/        One file per route; each page is a list of sections
  data/         All site content (see below)
  services/     Data-source interfaces with swappable implementations
  hooks/        Reusable React hooks (theme, projects, clipboard)
  config/       Feature flags
  styles/       Design tokens (tokens.css) and global styles
```

Styling uses CSS Modules (one `Component.module.css` next to each component). Colours, spacing and fonts come from the CSS variables in `src/styles/tokens.css`, which also define the light and dark themes.

#### Editing content
All text and links live in `src/data/`, so content changes don't need component changes:

| File | Content |
|---|---|
| `profile.ts` | Name, role, bio, email, location, portrait |
| `navigation.ts` | Pages shown in the nav (adding a path requires a matching page in `app/routes.tsx`) |
| `home.ts`, `interests.ts`, `now.ts` | Homepage buttons, "What I do" and "Now" |
| `about.ts`, `bookshelf.ts` | About page sections |
| `cv.ts` | CV content (also the context for the future CV assistant). Put the PDF in `public/` and set `pdfUrl` |
| `projects.ts` | Projects (`featured: true` shows one on the homepage) |
| `certificates.ts` | Certificates; thumbnails for PDF certificates live in `assets/images/certificates/thumbnails/` |
| `contact.ts`, `socials.ts` | Contact details, availability and social links (links without a URL are hidden) |

#### Feature flags and future backend
- `src/config/features.ts` toggles the "Ask about my CV" chat on the CV page.
- The CV chat and the projects list read data through interfaces in `src/services/` (`CvAssistantClient`, `ProjectsSource`). They currently use a mock assistant and the static `projects.ts`. Swapping in API-backed implementations only requires changing `src/services/*/index.ts`.

### Backend
The plan is to also have a FastAPI backend which will handle retrieval of any data or information from public APIs as well as any LLM requests.