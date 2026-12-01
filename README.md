# Personal Trainer (trainer-analytics)

> **Note:** This is not a real product. It's a school front-end project used for practising React and trying out different packages. Expect rough edges and unfinished features.

A small React + TypeScript app that shows customers and training sessions from a Personal Trainer REST API.

## Screenshots

**Customers:** list of customers with sorting, paging and delete

![Customer list](docs/screenshots/customers.png)

**Trainings:** training sessions with customer names and search by last name

![Training list](docs/screenshots/trainings.png)

**Calendar:** calendar view (work in progress, not showing trainings yet)

![Calendar](docs/screenshots/calendar.png)

## What's in it

- Customer list (`/`): view and delete customers
- Training list (`/trainings`): view trainings with the linked customer and search by last name
- Calendar (`/calendar`): month/week/day/agenda views
- Burger menu for navigating between pages

## Packages being tried out

| Package | Used for |
| --- | --- |
| [Vite](https://vite.dev/) + React + TypeScript | Project setup and tooling |
| [MUI](https://mui.com/) (`@mui/material`, `@mui/icons-material`) | UI components and icons |
| [MUI X Data Grid](https://mui.com/x/react-data-grid/) | Customer and training tables |
| [React Router](https://reactrouter.com/) | Page routing |
| [Day.js](https://day.js.org/) | Date formatting |
| [React Big Calendar](https://github.com/jquense/react-big-calendar) | Calendar page |

## Running it locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root with the API base URL (it must end with `/`):

   ```env
   VITE_API_URL=https://your-api-url/api/
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

### Other scripts

- `npm run build`: type-check and build for production
- `npm run lint`: run ESLint
- `npm run preview`: preview the production build
- `node scripts/seedCustomers.mjs` / `node scripts/seedTrainings.mjs`: add some fake test data to the API
