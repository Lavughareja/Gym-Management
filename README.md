# GymInvite — Gym Management (Frontend)

React 19 + TypeScript + Vite, Redux Toolkit, React Router 7, Tailwind CSS v4.

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build
npm run lint
```

API base URL is chosen in `src/utils/constants.ts` (`IS_LOCAL` / `IS_LIVE`).
Keys (Razorpay, Firebase) go in `.env` — never commit it. Anything prefixed with `VITE_` is visible in the browser.

## Folder structure

The code is grouped **by feature**: everything for one area of the app lives in one folder.

```
src/
  main.tsx                 entry: store, router, global styles
  app/                     app shell
    App.tsx
    store.ts               Redux store (combines every feature slice)
    hooks.ts               typed useAppDispatch / useAppSelector
    router/                AppRouter, ProtectedRoute
    pages/NotFound/
  features/
    <feature>/
      components/<Name>/<Name>.tsx    UI used inside the dashboard
      pages/<Name>/<Name>.tsx         full pages that have a route
      <feature>Api.ts                 HTTP calls for this feature
      <feature>Slice.ts               Redux state (if needed)
      <feature>Actions.ts             async thunks (if needed)
  components/              shared UI used by many features (modals, snackbar, banner)
  services/                axiosInstance, apiRoutes, firebase
  styles/                  tailwind.css (theme), global.css (CSS variables), components.css
  utils/                   constants and small helpers
```

Features: `announcements`, `attendance`, `auth`, `branding` (white-label), `crm`, `dashboard`,
`devices` (biometric), `expenses`, `health`, `managers`, `marketing` (public website),
`members`, `payments`, `plans`, `pt`, `settings`, `super-admin`, `trainers`, `workouts`.

### Rules

- **Imports** use the `@/` alias (`@/features/members/memberApi`), not `../../..`.
  Files in the same folder use `./`.
- **One component per folder**: `MembersTable/MembersTable.tsx`. If it ever needs its own CSS,
  put `MembersTable.css` next to it.
- **No HTTP calls in components.** Add a function to the feature's `*Api.ts` and call that.
  Endpoint paths live in `services/apiRoutes.ts`.
- **Something used by 2+ features** goes in `src/components/` (UI) or `src/utils/` (logic).
- Big pages are split like `features/dashboard/pages/MemberDashboard/`:
  a `useXxx` hook holds the state, a context shares it, and each panel is its own file in `panels/`.

## Styling

Use **Tailwind classes** in JSX. Colors come from CSS variables so they follow dark mode and each
gym's white-label colors:

```tsx
<p className="text-muted">…</p>                       // theme tokens from styles/tailwind.css
<div className="bg-[color:var(--bg-card)] p-4 rounded-xl">…</div>   // any variable from global.css
```

Available theme colors: `primary`, `primary-hover`, `primary-light`, `success`, `warning`,
`danger`, `muted`, `heading`, `body`, `surface`, `page`, `line`.

Keep plain CSS only for what Tailwind can't express cleanly (complex animations, third-party
markup). All CSS files are wrapped in `@layer components { … }` so Tailwind utilities always win.
Use `style={{ … }}` only for values computed at runtime (e.g. `width: progress + "%"`).
