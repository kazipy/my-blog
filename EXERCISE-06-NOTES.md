# Frontend Development — Exercise 06: Data Fetching

This note maps the implementation to the assignment. The course book named in the task sheet is Carl Rippon, *Learn React with TypeScript*, 3rd edition, Chapters 7 and 8. The book itself was not present in the repository, so the explanations below should be checked against those chapters and revised in your own words before submission.

## 1. Compare client-side and server-side fetching

**Server-side fetching.** Data is requested in a server environment before or while the server renders the page. It can access a database directly, keep database credentials out of browser bundles, reduce client JavaScript and provide content in the initial HTML. It is suitable for public content that should be available on first render and for operations requiring private credentials. Drawbacks include server execution and database latency on requests, and the result is not automatically interactive after hydration.

**Client-side fetching.** The browser requests data after the page loads. It is useful for interactive interfaces, user-triggered refreshes, live dashboards, filters and data that changes while the user stays on a page. It can update only the relevant UI and use a client cache. Drawbacks include loading and error states, network visibility in browser developer tools, extra client-side code and the need to manage caching, retries and synchronization.

**Choice and examples.** I would use server-side fetching for an initial article page or a page that needs private database access. I would use client-side fetching for a searchable dashboard, notification list or a blog interface where creating a post should refresh the list without navigating away. This project demonstrates both server-only database query functions and browser fetches through Route Handlers.

## 2. Querying the database on the server

The database connection is in `lib/db.ts`. It reads `TURSO_DATABASE_URL` and the optional `TURSO_AUTH_TOKEN` from environment variables. For local development, the example uses `file:local.db`. The table is created on first use and the starter rows are inserted only when the table is empty. Run `npm run db:seed` to initialize it manually.

Server-only query functions are in `lib/posts.ts`:
```ts
export async function getPosts() {
  await initializeDatabase();
  const result = await db.execute(
    "SELECT id, title, content FROM posts ORDER BY created_at DESC, rowid DESC"
  );
  return postsSchema.parse(result.rows);
}
```
The SQL is parameterized when a post ID is supplied, rather than concatenating user input into SQL.

## 3. Zod validation

`lib/schema.ts` defines `postSchema`, `postsSchema` and `createPostSchema`. The database query results and API responses are checked at runtime. The TypeScript types are inferred from the schemas using `z.infer`.

Three additional Zod capabilities I find useful:
1. **Discriminated unions** validate payloads that can have multiple variants, selected by a tag such as `type`.
2. **Transforms and coercion** normalize external values, for example converting a query-string number into a numeric value.
3. **Refinements** implement application rules that need custom checks, including validation involving multiple fields.

TypeScript types are removed during compilation and do not inspect values received at runtime. Zod schemas are executable validators, so they can check database rows, JSON responses and form input at runtime. This is why Zod can detect malformed external data while a TypeScript annotation alone cannot.

## 4. Loading indicators and Suspense

React Suspense lets a component tree display a fallback while a child suspends during rendering. The posts route includes a Suspense fallback and `app/posts/loading.tsx` supplies route-segment loading UI. The TanStack Query components also display their explicit pending state because ordinary `useQuery` does not suspend by default.

## 5. Error boundaries

Error boundaries isolate rendering errors and show a fallback UI instead of allowing an error to blank the entire interface. `app/posts/error.tsx` handles errors in the posts route segment, while `app/error.tsx` is a broader fallback for the route tree. Fetch failures managed by TanStack Query are shown using `isError` and a retry button; a normal query error is represented as query state and does not automatically reach a React error boundary.

## 6. Server Functions and database writes

A Server Function executes on the server and can perform trusted work, such as inserting into a database, without exposing database credentials to the browser. `lib/actions.ts` exports `createPostAction`: it validates FormData with Zod, inserts the record, revalidates the posts path and returns a safe success or error result. The final interactive create form uses the Route Handler and mutation approach required in Task 10.

## 7. TanStack Query concepts

TanStack Query manages asynchronous server state in React: query status, caching, background refetching, retries and cache invalidation. The **query key** uniquely identifies cached data. The **query function** performs the asynchronous request and returns its result. The **cache** stores successful data so components can reuse it and the library can decide when it should be refreshed.

Compared with manually combining `useEffect` and `useState`, it provides caching and request deduplication, standard loading/error states, retries, background refetching and cache invalidation. Drawbacks include another dependency, additional concepts and configuration. It may be unnecessary for a small component making one simple request that does not need caching, synchronization, retries or refetching.

## 8. Fetching posts with TanStack Query

`app/providers.tsx` creates a QueryClient and wraps the application in QueryClientProvider through the root layout. `PostsClient` calls `useQuery` with `queryKey: ["posts"]` and a query function that requests `GET /api/posts`. It displays pending, error and success states. `PostDetailClient` uses `["posts", id]` and fetches `GET /api/posts/:id`.

**Browser observation to record after testing:** Open Developer Tools → Network → Fetch/XHR, reload `/posts`, select the `/api/posts` request and record the GET method, HTTP status, response JSON and timing. Capture a screenshot for the exercise document. Temporarily use an invalid endpoint to observe the error UI and retry behavior, then restore the endpoint. Do not write an observation or claim a screenshot until you have personally performed this check.

## 9. Route Handlers

Next.js Route Handlers expose HTTP endpoints that can be called using browser `fetch`. They fit TanStack Query's query functions naturally and can be inspected with standard network tools. The list handler returns the posts array, the detail handler returns one post or a 404, and the POST handler validates JSON with Zod before inserting a post. The client also parses returned JSON with Zod. This keeps HTTP status and transport handling separate from the React components.

## 10. TanStack Query mutations

`useQuery` is for reading and caching server data. `useMutation` is for an operation that changes server data, such as creating a post. A mutation is triggered explicitly and exposes pending, success and error states. After a successful create request, the mutation calls `invalidateQueries({ queryKey: ["posts"] })`; TanStack Query then refreshes the post list so the new item appears.

## Sources

- Rippon, Carl. *Learn React with TypeScript*, 3rd edition, Chapters 7 and 8 (primary course source specified by the assignment; consult the book directly).
- React Suspense: https://react.dev/reference/react/Suspense
- Next.js loading UI and streaming: https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming
- Next.js error handling: https://nextjs.org/docs/app/getting-started/error-handling
- Next.js Route Handlers: https://nextjs.org/docs/app/building-your-application/routing/route-handlers
- Zod documentation: https://zod.dev/
- TanStack Query React overview: https://tanstack.com/query/latest/docs/framework/react/overview
- TkDodo, “Why You Want React Query”: https://tkdodo.eu/blog/why-you-want-react-query
- Percio Castello, “TanStack Query vs. useEffect”: https://perciocastelo.com.br/blog/en/tanstack-query-vs-useeffect-data-fetching-react.html

## AI-use disclosure — personalize before submission

I used ChatGPT as a programming and study assistant to help interpret the exercise requirements, plan the implementation and explain technical concepts. I checked the implementation in my own project and used the course book and documentation as learning sources. I reviewed and rewrote the explanations in my own words before submitting.

## Checks still required on the student's computer

Run `npm install`, `npm run db:seed`, `npm run lint` and `npm run build`. Open the site and verify the list, detail, create-post flow and error handling. Capture your own Network panel screenshots and record actual results. Update the AI disclosure to describe exactly what you did. Do not claim tests passed until they have been run.
