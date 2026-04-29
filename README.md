# GitHub Analytics Dashboard

A senior-level React dashboard that pulls live data from the GitHub public API and displays analytics across three views: Overview, Repositories, and Activity.

![Github Analytics](./screenshot.png)

## Tech stack

| Tool | Why it's here |
|---|---|
| React 18 | UI framework |
| TypeScript | Full type safety across API responses, state, and components |
| Redux Toolkit | Global state with `createSlice`, `createAsyncThunk`, `createSelector` |
| React Router v6 | Nested routes, URL-driven filters via `useSearchParams` |
| Recharts | Area chart and Pie chart for analytics |
| date-fns | Lightweight date formatting |
| Vite | Fast dev server and build tool |

## Architecture highlights (good interview talking points)

### 1. Layered API abstraction
`githubApi.ts` wraps all `fetch` calls in one place. If GitHub ever changes their API or you want to add a mock, you only change one file.

### 2. Async thunks with fine-grained loading states
Each resource (user, repos, events) has its own `LoadingState` in Redux — `idle | loading | succeeded | failed`. This lets the UI show partial data as it arrives.

### 3. Memoized selectors (`createSelector`)
`githubSelectors.ts` derives all computed data (language stats, activity, filtered repos) via `createSelector`. These only recompute when their inputs change — no wasted renders.

### 4. URL-driven filters
The `useRepoFilters` hook stores sort/language/search in the URL via `useSearchParams`. Filters survive page refresh and are shareable as links — a real-world UX pattern.

### 5. Typed custom hooks
`useGithubData` and `useRepoFilters` abstract away dispatch and selector boilerplate. Components stay clean.

### 6. Typed Redux hooks
`useAppDispatch` and `useAppSelector` are typed wrappers — the correct pattern vs using raw `useDispatch`/`useSelector`.

## Getting started

```bash
# Clone and install
git clone https://github.com/YOUR_USERNAME/github-analytics-dashboard
cd github-analytics-dashboard
npm install

# (Optional but recommended) Add a GitHub token to raise API rate limit
echo "VITE_GITHUB_TOKEN=ghp_yourtoken" > .env

# Start dev server
npm run dev
```

Open `http://localhost:5173`, type any GitHub username, and explore.

## Deployment (Vercel — 2 minutes)

1. Push to GitHub
2. Go to vercel.com → Import project
3. Add `VITE_GITHUB_TOKEN` as an environment variable (optional)
4. Deploy

## Folder structure

```
src/
├── app/
│   ├── store.ts          # Redux store
│   └── hooks.ts          # Typed useAppDispatch / useAppSelector
├── features/
│   └── github/
│       ├── githubApi.ts       # API layer
│       ├── githubSlice.ts     # Slice + async thunks
│       └── githubSelectors.ts # Memoized selectors
├── hooks/
│   ├── useGithubData.ts   # Data fetching hook
│   └── useRepoFilters.ts  # URL filter hook
├── pages/
│   ├── SearchPage.tsx
│   ├── DashboardLayout.tsx
│   ├── OverviewPage.tsx
│   ├── ReposPage.tsx
│   └── ActivityPage.tsx
└── types/
    └── github.types.ts   # All TypeScript interfaces
```
