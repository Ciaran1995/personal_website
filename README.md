# Personal Website

Development of my personal website. Mostly aimed at providing another source of professional information about me but with some extra features and more informal/personal touches.

## Site Location
When completed the site will be found at [https://ciaranmcdonnell.com/](ciaranmcdonnell.com) which has a placeholder page for now.

## Development Details
### Frontend 
The frontend is a single-page application built with [React](https://react.dev/) and written in TypeScript. Client-side routing between pages (Home, CV, Certificates, About Me, Projects, Contact) is handled by [React Router](https://reactrouter.com/).

The project uses [Vite](https://vite.dev/) as its build tool.

Useful scripts: `npm run dev` (local server), `npm run build`, `npm run lint` and `npm test` ([Vitest](https://vitest.dev/) + React Testing Library).

### Backend
The plan is to also have a FastAPI backend which will handle retrieval of any data or information from public APIs as well as any LLM requests.