# Lab 12: User Directory (CS-301L)

React application for Lab 12: component state, reusable components, an external API and child properties.

## Run

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev               # http://localhost:5173
```

Other scripts: `npm run build` (production build), `npm run preview`, `npm run lint`.

The data comes from the free demo API https://jsonplaceholder.typicode.com. An internet connection is required.
The API address is set with `VITE_API_URL` in `.env`.

## Structure

```
src/
  main.jsx, App.jsx, index.css, config.js
  hooks/useFetch.js                 custom hook: data, loading, error, refetch
  components/ui/                    reusable: Button, Card, Spinner, ErrorMessage, SearchBar, Avatar, Tabs
  components/                       UserList, UserCard, UserDetails, ProfileInfo, UserPosts, PostItem,
                                    NewPostForm, UserTodos
  examples/                         small practice components from the manual
                                    (Counter, ToggleDemo, ControlledForm, ProfileEditor, TaskList,
                                     LiftingDemo, FetchBasic, ChildrenDemo)
```

To try an example, import it in `App.jsx` and render it (see the Lab 12 manual, section 2.3).

## Concepts

| File | Concept |
| --- | --- |
| `App.jsx` | state lifted up (`selectedUser`, `favorites`), immutable updates |
| `UserList.jsx` | `useFetch`, controlled search, derived data |
| `ui/Button.jsx`, `ui/Card.jsx` | reusable components, `...rest`, slots, `children` |
| `ProfileInfo.jsx`, `UserCard.jsx` | nested properties, `?.` and `??` |
| `ui/Tabs.jsx` | `Children.toArray`, reading `child.props.label` |
| `hooks/useFetch.js` | `fetch`, `useEffect`, `AbortController`, cleanup |
| `NewPostForm.jsx` | controlled form, POST request |
