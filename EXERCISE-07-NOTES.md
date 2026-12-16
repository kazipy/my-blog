# Frontend Development — Exercise 07
## Shared state and working with forms

> **Important for submission:** This is a working study draft, not a finished personal submission. The assignment says AI-generated answers must not be copied directly and AI cannot be the primary source. Rewrite the explanations in your own words after reading the cited book sections. Add your own screenshots and actual test results. Complete the itsLearning self-assessment yourself.

## 1. Creating the project for shared state management

### 1a. Implementation
The learning project is in `exercise-07/shared-state`. It is a small Vite + React + TypeScript project. It has four selectable demonstrations: prop drilling, better composition, React Context and Zustand.

Run:
```bash
cd exercise-07/shared-state
npm install
npm run dev
```

### 1b. Three code areas to explain
1. **Root provider — `src/main.tsx`:** The `UserProvider` wraps `App`. This makes the context value available to components rendered anywhere below the provider.
2. **Context and custom hook — `src/state/UserContext.tsx`:** `createContext` creates the shared context; `UserProvider` owns the authentication state and callbacks; `useUser` reads the context and gives a clear error if it is used outside the provider.
3. **Zustand store — `src/state/useUserStore.ts`:** `create` builds a store containing state and actions. Components can subscribe to only the state fields they need by using selectors.

*Add screenshots of the project running and the relevant code editor views.*

## 2. Prop drilling and better composition

### 2a. Implementation
The prop-drilling demo in `src/App.tsx` places the username, permissions and loading state in the Home-level component. It passes those values and the sign-in/sign-out callbacks through `PageLayout` and `Navigation` to `UserMenu`. The intermediate components forward props even though they do not need the authentication data.

### 2b. What is prop drilling?
Prop drilling means passing data and callback functions from a component that owns state down through several layers of child components until the component that needs the data is reached. A parent can pass both a value (for example, a username) and a function (for example, a sign-out callback). The deep child calls the callback, and the parent updates its own state. React then renders the affected component tree with the new value. This works with ordinary React props and is easy to understand in a small tree, but becomes cumbersome when many intermediate components must forward props they do not use.

### 2c. Is Home the right place for authentication state?
Home is a reasonable owner only if authentication is needed solely by Home and its immediate descendants. If the header, navigation, profile, and multiple unrelated sections need the same username, permissions and loading status, placing the state in one page component couples those areas to that page and forces props through intermediate components. A better owner is a shared provider or store placed high enough in the component tree to cover all consumers. State should still live as close as practical to the components that need it; moving every state value globally would create unnecessary shared state.

### 2d. Better composition
The composition demo passes a ready-made child element into a layout component through `children`. The layout renders the child without knowing about username, permissions or authentication callbacks. This removes the need for the layout to accept and forward unrelated props. Composition scales well for reusable layout and slot-like content, but it does not solve every shared-state problem: when many independently located components need the same changing data, Context or a store may be more suitable.

## 3. React Context

### 3a. Implementation
The implementation is in `src/state/UserContext.tsx` and is mounted in `src/main.tsx`. The provider stores the user, loading status and actions. The Context demo reads the values using the custom `useUser` hook instead of receiving them through each intermediate component.

### 3b. What is Context? What do UserContext and UserProvider do?
React Context provides a way to make a value available to components below a provider without explicitly passing that value through every intermediate component. `UserContext` is the channel through which the shared authentication value is exposed. `UserProvider` owns the state and callback functions, creates the context value, and wraps the part of the application that needs access. Context does not itself perform authentication; it only distributes the value supplied by the provider.

### 3c. How is UserContext used?
The provider wraps the application. A descendant calls `useContext(UserContext)`; in this project, `useUser()` wraps that call and checks that the provider exists. Components can then read `user` and `loading`, or call `signIn`, `signOut` and `togglePermissions`.

### 3d. Context compared with prop drilling
Context removes the need to forward props through components that do not use them. It is useful for values needed across many levels, such as a signed-in user, theme or locale. It does not remove all state-management concerns. Consumers that read a context can re-render when its provider value changes; a large context value can therefore cause broader updates than intended. Context values and providers can also become difficult to organize when an application has many unrelated shared concerns. Splitting contexts, keeping provider values stable, and using a store with selectors are possible approaches.

## 4. Zustand

### 4a. Implementation
The store is in `src/state/useUserStore.ts`. It contains the same basic user state and actions as the Context version. The Zustand demo selects individual fields and actions from the store. Unlike Context, the store does not need a React provider wrapping the application.

### 4b. What is Zustand?
Zustand is a small state-management library for React. A store is created with `create`, and components read or update it through the returned hook. In this example the store contains user data, loading status, sign-in/sign-out actions and a permission toggle. Compared with prop drilling, Zustand avoids forwarding values through intermediate components. Compared with a basic Context value, components can subscribe to selected store fields, helping limit updates to components whose selected values change. Trade-offs include adding a dependency and another state-management pattern, deciding which state belongs in the store, and keeping store actions and data organized. Zustand does not automatically solve server-data caching or form validation.

## 5. TanStack Query as shared application state

TanStack Query shares **server state** through a query cache. Components that call the same query with the same query key can read the cached result instead of each maintaining a separate copy of the fetched data. The library manages request status, caching, background refetching, retries and synchronization. After a mutation, a query can be invalidated so that affected data is fetched again. The `staleTime` option controls how long cached data is considered fresh. This is different from Context or Zustand: TanStack Query is especially useful for data owned by a server, while Context/Zustand are more suitable for client-side state such as UI preferences or local authentication display state. URL parameters can also share navigational state such as search filters.

## 6. Project and native form

### 6a. Project and SQLite database
The form exercise is integrated into the repository's existing Next.js application. The database script is `scripts/createContactDatabase.mjs`; the database table stores name, email, reason, notes and creation time. Configure `DB_URL=file:exercise-07/forms/data/forms.db` in `.env.local`, then run:
```bash
node scripts/createContactDatabase.mjs
```

### 6b. Native HTML contact form
Open `/contact/native`. The form uses native HTML input controls and browser validation attributes such as `required`, `type="email"` and `maxLength`. It demonstrates that basic validation can be provided by the browser without writing custom JavaScript.

### 6c. Thanks page and Next.js Form
The native example imports `Form` from `next/form` and navigates to `/contact/thanks` with the submitted values as query parameters. The Thanks page awaits `searchParams` inside a component rendered under React `Suspense`, as required by the assignment.

### 6d. Test and build
Run `npm run build` and `npm run lint` at the repository root. Submit screenshots of successful commands and the browser form. Do not mark this task as passed until you have run these commands locally.

## 7. Route Handler submission

### 7a. Contact type and insertContact
`lib/contact-schema.ts` defines the Contact type from the Zod schema. `lib/contact-db.ts` exports `insertContact`, which inserts validated contact data into SQLite using a parameterized SQL statement.

### 7b–c. Route Handler and form integration
The Route Handler is `app/api/contact/route.ts`. It receives a POST request, reads the submitted FormData, validates it, inserts valid data and redirects to the Thanks page. The form at `/contact/route-handler` uses `method="POST"` and `action="/api/contact"`. The handler returns a 400 response for invalid data and a 303 redirect after a successful insert.

### 7d. Test and build
Submit a valid contact, confirm the redirect, and inspect the SQLite `contacts` table to confirm that the row was stored. Try invalid data as well. Then run the root build and lint commands. Record only results you actually observed.

## 8. Server Action submission

### 8a. Server Action
`lib/contact-actions.ts` begins with the `"use server"` directive and exports `submitContact`. The contact form passes this function to the form `action` prop. This allows Next.js/React to invoke the server function directly for form submission.

### 8b. JavaScript enabled and disabled
The Server Action form is available at `/contact`. Test once with JavaScript enabled and again with JavaScript disabled in the browser. Confirm that a valid submission is saved in SQLite in both cases. Add screenshots and database evidence after performing the tests; do not infer success from the code alone.

### 8c. Server-side Zod validation
`contactSchema` checks that the name is present and no longer than 50 characters, the email has a valid format, and a reason is provided. Notes are optional. The Server Action calls `safeParse` on submitted form data. Invalid data is not inserted; the action returns field errors which the form displays to the user.

### 8d. Test and build
Test valid and invalid submissions, confirm only valid submissions reach the database, and run `npm run build` and `npm run lint`. Add your actual results.

### 8e. Route Handler versus Server Action
A Route Handler exposes an HTTP endpoint such as `POST /api/contact`. A form or other client can send a request to that endpoint, and the handler explicitly reads the request, validates data, performs the mutation and returns an HTTP response. This is useful when an endpoint must be consumed by different clients or when a clear HTTP API is required. It also requires explicit request/response and navigation handling.

A Server Action is a server-side function invoked through React/Next.js form integration. It can be passed directly to a form's `action` prop, receive `FormData`, perform the mutation and redirect or revalidate data. It reduces endpoint and client-side request boilerplate and supports progressive enhancement, including form submission without JavaScript. It is more closely coupled to the Next.js application and is not a general-purpose public API replacement. Both approaches still require server-side validation, authorization where appropriate, and safe database operations.

## 9. Form validation

### 9a. What is validation and why does it matter?
Form validation checks submitted values against rules before the application accepts or stores them. It prevents incomplete, malformed or unsuitable data from entering the system and helps users correct mistakes. Examples include requiring a name and checking that an email address follows a valid email format. Other common rules include maximum text length and a required selection.

### 9b. Client-side versus server-side validation
Client-side validation runs in the browser before or during submission. HTML attributes such as `required`, `type="email"` and `maxLength` can provide immediate feedback. Server-side validation runs on the server after the request arrives and checks the submitted data before processing or storing it. Client-side validation improves usability and reduces avoidable requests; server-side validation protects the integrity of the application and its data.

### 9c. Why server validation is still necessary
Browser validation cannot be trusted as a security boundary. A user can disable JavaScript, bypass the browser interface, alter a request or call the endpoint directly. Therefore the server must independently validate every submitted value before using it. The project applies Zod validation in the Server Action and Route Handler.

### 9d. Handling invalid submissions
The application should not save invalid data. It should return a clear response, identify which fields need correction, and preserve the values the user already entered where possible. Error messages should be associated with the relevant fields and understandable to users. The server should log unexpected technical failures safely without exposing sensitive implementation details. Once the user corrects the data, they should be able to submit again.

## AI-use disclosure — personalize before submission
Suggested factual disclosure to adapt: “I used ChatGPT to help me understand the exercise requirements, discuss implementation options, review code structure and identify issues. I checked the implementation against the course book and official documentation, ran the tests locally, and rewrote the explanations in my own words. The final screenshots and test results are my own.”

## References
1. Rippon, C. (2025). *Learn React with TypeScript* (3rd ed.). Packt Publishing. Chapter 9, “Working with Forms”; Chapter 10, “State Management”. **Primary course source.**
2. React documentation. “Passing Data Deeply with Context.” https://react.dev/learn/passing-data-deeply-with-context
3. React documentation. “Sharing State Between Components.” https://react.dev/learn/sharing-state-between-components
4. Zustand documentation. “Introduction.” https://zustand.docs.pmnd.rs/getting-started/introduction
5. TanStack Query documentation. “Overview.” https://tanstack.com/query/latest/docs/framework/react/overview
6. Next.js documentation. “Forms and Mutations.” https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations
7. Zod documentation. “Basic usage.” https://zod.dev/basics
