# Full Stack Web Development — Lab 12

CS-301L Full Stack Web Development (Lab), Air University, Islamabad.

**Topic:** State, Reusable Components, External API and Child Properties (20 marks).

## Contents

| Folder | What it is |
| --- | --- |
| `lab12/` | The graded project: **Post Explorer** — a React app that explores posts from the JSONPlaceholder API, with a local Task Manager and a Users section. Built fresh for this lab; the manual's User Directory was not reused. |
| `lab12-react/` | The reference code from the Lab 12 manual (User Directory) — included for comparison only, not part of the graded project. |

## How to run the graded project

```bash
cd lab12
npm install
npm run dev      # open http://localhost:5173
npm run build    # production build into dist/
```

Copy `lab12/.env.example` to `lab12/.env` to change the API address
(`VITE_API_URL`, default `https://jsonplaceholder.typicode.com`).

## What the app covers

1. **TaskManager** — local state only: add / toggle / delete tasks, All/Active/Done filters, derived list and counters.
2. **Reusable components** (`src/components/ui/`) — Button, Card, Spinner, ErrorMessage, SearchInput, each with its own CSS Module.
3. **PostsPage** — `useFetch` custom hook, loading / error / retry, search by title, pagination (5 per page).
4. **Users + compound components** — UserCard with `?.` / `??` fallbacks (plus a hard-coded user without address/company), Accordion / AccordionItem, ButtonGroup (`cloneElement`).
5. **POST / DELETE** — add a post (new post at top, "new" label) and delete a post (per-post "Deleting..." state).
6. **Structure** — `components/ui/`, `components/`, `hooks/`, `config.js`; README with run instructions, component tree, props table and reflection answers; screenshots in `lab12/screenshots/`.
