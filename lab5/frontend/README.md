# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
## React Component
- any web app is build by diffrent component
- it is a special type of js function that must return html content/s
- it may call user defined html tags
- it must be called inside angle <>
- must be closed<>
- the first must be capital letter

## React State (`useState`) & Event Handling (`onClick`)
- `useState` returns two things: a state variable and an updater function (e.g., `const [mProducts, setMProducts] = useState([]);`).
- Never modify a state variable directly (like `count++`); always use its setter function (`setCount(count + 1)`).
- Event handlers like `onClick` trigger functions when a button (e.g., `Load Products`) is clicked.
- Conditional checks (e.g., `if (count > 0)`) and `disabled={count === 0}` prevent invalid state values like negative counts.

## Fetching Data from API (`async` / `await`)
- `fetch("https://dummyjson.com/products")` sends a network request to get live data from an external API.
- Always check `if (!resp.ok)` to catch HTTP errors and parse the response using `await resp.json()`.
- Wrap API calls in a `try...catch` block so the app handles network failures gracefully without crashing.

## Side Effects (`useEffect`)
- `useEffect(() => { ... }, [])` runs code automatically when the component first mounts (loads on screen).
- The empty dependency array `[]` ensures the API fetch runs only once on initial load rather than in an infinite loop.
- **Important Rule:** Never make the `useEffect` callback function directly `async` (`useEffect(async () => ...)` causes errors). Instead, define an `async` helper function inside or outside and call it inside `useEffect`.

## Rendering Lists & Passing Props (`map` & `{...item}`)
- Use `.map()` to loop through an array of fetched products and render a `<Product />` component for each item.
- Always pass a unique `key` prop (e.g., `key={item.id}`) to the outer list element so React can track items efficiently.
- Use the spread operator (`<Product {...item} />`) or destructuring (`({ price, thumbnail, rating, title })`) to pass and receive data cleanly.

## Tailwind CSS Layout (Grid vs. Horizontal Scroll)
- **Responsive Grid:** `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6` arranges cards in rows and columns based on screen size.
- **Horizontal Scroll Row:** `flex flex-row gap-6 overflow-x-auto` places all product cards in a single horizontal scrollable line.
- **`shrink-0`:** Adding `w-72 shrink-0` on each `<li>` inside a flex container prevents cards from squeezing or shrinking horizontally.