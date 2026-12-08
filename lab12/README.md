# Post Explorer — Lab 12

CS-301L Full Stack Web Development (Lab), Air University, Islamabad.

A React app that explores posts from the JSONPlaceholder API. It also has a
local Task Manager (Task 1), a Users section with safe nested properties
(Task 4A), an Accordion of posts with comments loaded only when an item is
opened (Task 4B), and add/delete post forms (Task 5). Built with Vite +
React (JavaScript), function components and Hooks only. No UI libraries and
no state libraries.

## How to run

```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Copy `.env.example` to `.env` to change the API address. The only setting is
`VITE_API_URL` (no trailing slash). Restart `npm run dev` after changing
`.env`. The app works with the default value:

```text
VITE_API_URL=https://jsonplaceholder.typicode.com
```

## Component tree

```text
App
|-- TaskManager                    state: tasks, text, filter
|     |-- Card, SearchInput, Button, ButtonGroup
|-- PostsPage                      state: searchText, page, addedPosts,
|     |                            deletedIds, deletingIds, deleteErrors
|     |-- useFetch                 GET /posts?_limit=20
|     |-- Card, SearchInput
|     |-- NewPostForm              POST /posts
|     |-- Accordion
|     |     |-- AccordionItem (one per post on the page)
|     |           |-- PostComments GET /posts/:id/comments (only when opened)
|     |           |-- Button (Delete)  DELETE /posts/:id
|     |-- ButtonGroup (Previous / Next)
|     |-- Spinner, ErrorMessage
|-- UsersSection                   state: none (data from useFetch)
      |-- useFetch                 GET /users
      |-- UserCard (one per user + one hard-coded user without address)
      |-- Spinner, ErrorMessage
```

## Reusable components (src/components/ui/)

| Component | Props | Type | Default | Purpose |
| --- | --- | --- | --- | --- |
| Button | `children` | node | — | Content of the button |
| Button | `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Colour of the button |
| Button | `size` | `'sm' \| 'md'` | `'md'` | Size of the button |
| Button | `type` | string | `'button'` | HTML button type |
| Button | `className` | string | `''` | Extra CSS classes |
| Button | `...rest` | any | — | Any other prop (`onClick`, `disabled`, `aria-*`) is passed to `<button>` |
| Card | `title` | string | — | Optional heading; no heading is shown when missing |
| Card | `footer` | node (JSX) | — | Slot shown at the bottom, only when given |
| Card | `children` | node | — | Main content of the card |
| Spinner | `label` | string | `'Loading...'` | Text next to the animated circle |
| ErrorMessage | `message` | string | — | Error text shown in the red box |
| ErrorMessage | `onRetry` | function | — | Optional; when given, a "Try again" button is shown |
| SearchInput | `value` | string | — | Controlled value (owned by the parent) |
| SearchInput | `onChange` | function | — | Called with the new text: `onChange(newText)` |
| SearchInput | `label` | string | `'Search'` | Label above the input |
| SearchInput | `placeholder` | string | `'Type to search...'` | Placeholder text |

## Reflection questions

1. **Why can a normal variable not be used instead of state? What exactly
   happens when you call the setter function?**
   A normal variable is reset to its initial value on every render, and
   changing it does not tell React to draw again — the screen keeps showing
   the old value. When you call the setter, React schedules a re-render: it
   calls the component function again, `useState` returns the new value, and
   React updates only the parts of the page that changed.

2. **Why is `tasks.push(x); setTasks(tasks);` wrong, and what should you
   write instead?**
   `push` changes the existing array, so it is still the same object in
   memory — React compares the old and new state, sees no difference, and
   may not re-render. Write `setTasks((current) => [...current, x])` instead:
   the spread operator builds a new array, so React sees a new value.

3. **What does the dependency array of `useEffect` control? What happens if
   you leave it out, and what if you pass an empty array?**
   It controls when the effect runs again. With `[userId]` it runs after the
   first render and whenever `userId` changes. With `[]` it runs only once,
   after the first render (mount). With no array it runs after every render —
   and a fetch inside it usually causes an infinite loop, because the fetch
   updates state, which re-renders, which runs the effect again.

4. **What is the purpose of `...rest` in a reusable Button, and what is a
   "slot" prop such as `footer`?**
   `...rest` collects every prop the caller passes that is not destructured
   (`onClick`, `disabled`, `aria-label`, ...) and forwards it to the real
   `<button>`, so the Button stays flexible without listing every possible
   prop. A slot is a prop that receives JSX: `footer={<Button>View</Button>}`
   lets the caller place different content in a fixed position of the Card.

5. **Why can you not call `children.map(...)` directly, and how can a parent
   component read a property of its children?**
   `children` is not always an array — it can be a string, a single element,
   or `null`, so `.map` may not exist and the code crashes. Use the `Children`
   helper (`Children.map`, `Children.toArray`), which handles every case. A
   parent reads a child's props from the element object: `child.props.title`.
   It can also add props with `cloneElement(child, extraProps)`.

6. **Does `fetch` throw an error for a 404 response? How do you handle it?**
   No. `fetch` only rejects when the network itself fails (no internet, wrong
   domain). A 404 or 500 response still resolves, so you must check
   `response.ok` yourself and throw, for example:
   `if (!response.ok) throw new Error('Request failed with status ' + response.status)`.

## Screenshots

Evidence for every task is in `screenshots/` (`task1.png`, `task2.png`, ...).
