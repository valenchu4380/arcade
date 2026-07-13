# Design: arcadebot-mvp — Port Reference Screens to Next.js App Router

## Technical Approach

Map the 5-screen SPA hash-router prototype onto Next.js App Router route groups. Each reference screen becomes a route page; page-level Server Components delegate interactivity to Client Components to keep the server/client boundary clean. Shared concerns (nav, auth, backgrounds) live in the root layout. Data stays client-side via typed constants and localStorage — no backend.

## Architecture Decisions

### Decision: File Structure

| Option | Tradeoff | Decision |
|--------|----------|----------|
| One flat `_components/` at root | Simple import path but no co-location | **Route-group `_components/`** — each route owns its client components |
| All components inline in `page.tsx` | No file splitting, hard to maintain | Co-located per route keeps concerns local |

`_components/` per route group (`biblioteca/_components/`, `detalle/[id]/_components/`, etc.). Not `components/` at root — each screen's client components stay with their route.

### Decision: Client Boundary

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Whole page as Client | Loses RSC benefit but simpler | **Server page → Client component** — page.tsx is a thin Server wrapper, delegates to `<LibraryClient/>` etc. |
| Mixed Server/Client per file | Optimal but over-engineered for mock data | No real async data — Server pages are pass-through |

Server page = 3 lines. Client component = all interactivity. No `use client` leak to layout.

### Decision: Auth Context Placement

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Per-page auth | Duplicated state setup | **Root layout wrapper** — single `<AuthProvider>` wraps `<Nav/>` and `<main>`, provides `user`, `login`, `logout`, `saveScore` |

`AuthContext` is a Client Component rendered inside the Server root layout. Reads/writes `localStorage('av_user')`.

### Decision: CSS Strategy

| Option | Tradeoff | Decision |
|--------|----------|----------|
| CSS Modules per component | Isolated but verbose for static retro classes | **`globals.css` classes directly** — the ~950 lines of retro CSS cover all screens. Tailwind for layout/grid utilities only. |
| Tailwind-only | 950 lines would need full rewrite | No duplication — use existing `.card`, `.btn`, `.crt`, `.podium`, `.lb-row`, `.chip`, etc. |

### Decision: Navigation

| Option | Tradeoff | Decision |
|--------|----------|----------|
| `<Link>` for everything | Cleaner but can't pass complex state | **`<Link>` for static routes, `useRouter` for programmatic** (e.g., "JUGAR" button navigates to `player/[id]`) |
| Hash-router parity | Unnecessary abstraction | Direct URL paths: `/biblioteca`, `/detalle/[id]`, `/player/[id]`, `/auth`, `/salon` |

## Data Flow

```
RootLayout (Server)
  ├─ <AvBg/> <AvNoise/>           (Server — static decorative)
  ├─ <AuthProvider>                (Client — reads localStorage, provides context)
  │    ├─ <Nav/>                   (Client — reads AuthContext, usePathname for active links)
  │    └─ <main>{children}</main>  (Server → page → Client wrapper)
  └─ <Footer/>                     (Server)
```

```
AuthContext flow:
  login(name)  → setUser({name}) → localStorage.setItem("av_user", JSON.stringify({name}))
  logout()     → setUser(null)   → localStorage.removeItem("av_user")
  saveScore(e) → push to localStorage("av_scores") array
  user         → read from localStorage("av_user") on mount
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `app/layout.tsx` | **Modify** | Wrap `<body>` with `<AvBg/> <AvNoise/> <AuthProvider><Nav/></AuthProvider>`, add `<Footer/>` |
| `app/page.tsx` | **Modify** | Return redirect (302) to `/biblioteca` via `redirect()` from `next/navigation` |
| `app/biblioteca/page.tsx` | **Create** | Server wrapper — renders `<LibraryClient/>` |
| `app/biblioteca/_components/LibraryClient.tsx` | **Create** | Client: search state, category filter, filtered grid, empty state |
| `app/biblioteca/_components/GameCard.tsx` | **Create** | Client: mouse-move tilt effect, cover art, score badge, JUGAR button |
| `app/detalle/[id]/page.tsx` | **Create** | Server: `const { id } = await params`, passes to `<DetailClient id={id}/>` |
| `app/detalle/[id]/_components/DetailClient.tsx` | **Create** | Client: finds game by id, cover, tags, stat strip, action buttons |
| `app/detalle/[id]/_components/Leaderboard.tsx` | **Create** | Client: accepts `scores` prop, renders `.lb-row` ranked table |
| `app/player/[id]/page.tsx` | **Create** | Server: `await params`, passes `id` to `<GamePlayer id={id}/>` |
| `app/player/[id]/_components/GamePlayer.tsx` | **Create** | Client: score/lives/level state, interval score tick, pause/over flags |
| `app/player/[id]/_components/CRTScreen.tsx` | **Create** | Client: CRT frame, `.game-arena` with grid-floor + ship + enemies, pause overlay |
| `app/player/[id]/_components/HUD.tsx` | **Create** | Client: `.player-hud` with name, score, lives, level, action buttons |
| `app/player/[id]/_components/GameOverModal.tsx` | **Create** | Client: `.modal` with final score, name input, save/restart/navigate buttons |
| `app/auth/page.tsx` | **Create** | Server wrapper — renders `<AuthClient/>` |
| `app/auth/_components/AuthClient.tsx` | **Create** | Client: tab state (in/up), user/pass/email fields, form submit, guest mode, social stubs |
| `app/salon/page.tsx` | **Create** | Server wrapper — renders `<HallClient/>` |
| `app/salon/_components/HallClient.tsx` | **Create** | Client: game tab state, podium, score table, "your score" row |
| `app/salon/_components/Podium.tsx` | **Create** | Client: gold/silver/bronze slots from top 3 scores |
| `app/salon/_components/ScoreTable.tsx` | **Create** | Client: ranked rows with top-3 styling, user highlight |
| `lib/types.ts` | **Create** | `Game`, `Score`, `User` interfaces |
| `lib/data.ts` | **Create** | `GAMES` (8 const), `CATS` (5), `PLAYERS` (18), `seededScores(seed, count)` |
| `components/AvBg.tsx` | **Create** | Server: renders `.av-bg` div (static decorative) |
| `components/AvNoise.tsx` | **Create** | Server: renders `.av-noise` div (static decorative) |
| `components/Nav.tsx` | **Create** | Client: logo, links with `usePathname()` active detection, mobile panel, coin counter, auth button |
| `components/Footer.tsx` | **Create** | Server: simple footer with copyright |
| `components/AuthContext.tsx` | **Create** | Client: `createContext`, `useState` from `localStorage('av_user')`, provider with `user`, `login`, `logout`, `saveScore` |

## Interfaces / Contracts

```typescript
// lib/types.ts
export interface Game {
  id: string;
  title: string;
  short: string;
  long: string;
  cat: string;
  cover: string;
  color: string;
  best: number;
  plays: string;
}

export interface Score {
  rank: number;
  name: string;
  score: number;
  date: string;
}

export interface User {
  name: string;
}

// AuthContext shape
export interface AuthContextValue {
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
  saveScore: (entry: { game: string; score: number; name: string }) => void;
}
```

## Testing Strategy

No test runner installed (per `openspec/config.yaml`). Manual visual verification against reference prototypes.

## Migration / Rollout

No migration required. The prototype is standalone — this is a greenfield Next.js port. Verify by navigating all 5 routes at desktop and mobile viewports.

## Open Questions

None.
