# Tasks: arcadebot-mvp — Arcade Vault MVP

## Task Breakdown

---

- [x] Task 1 complete

### Task 1: Data Layer

**Description**: Create the typed data layer — game/score/user interfaces and seeded mock data.

| Field | Value |
|-------|-------|
| **Files** | `lib/types.ts` (create), `lib/data.ts` (create) |
| **Dependencies** | Nothing |
| **Est. Lines** | ~150 |
| **Type** | Server (pure TS, no React) |
| **Acceptance** | `Game`, `Score`, `User` interfaces exported; `GAMES` (8 games), `CATS` (5 categories), `PLAYERS` (18 names) constants defined; `seededScores(seed, count)` function returns deterministic score arrays; all types pass `tsc --noEmit` |

---

- [x] Task 2 complete

### Task 2: Auth Context

**Description**: Create the AuthContext provider that wraps the app and exposes user state, login/logout/guest actions, and score persistence to localStorage.

| Field | Value |
|-------|-------|
| **Files** | `components/AuthContext.tsx` (create) |
| **Dependencies** | Nothing |
| **Est. Lines** | ~60 |
| **Type** | Client |
| **Acceptance** | `AuthContext` provides `{ user, login, logout, loginAsGuest, isAuthenticated, saveScore }`; initializes from `localStorage('av_user')` on mount; `saveScore` pushes to `localStorage('av_scores')`; exports `useAuth()` hook; passes `tsc --noEmit` |

---

- [x] Task 3 complete

### Task 3: Shared Layout Components

**Description**: Create the shared visual components — background decorations, navigation bar with auth awareness, and footer.

| Field | Value |
|-------|-------|
| **Files** | `components/AvBg.tsx` (create), `components/AvNoise.tsx` (create), `components/Nav.tsx` (create), `components/Footer.tsx` (create) |
| **Dependencies** | Task 2 (Nav needs AuthContext for login button / user name) |
| **Est. Lines** | ~146 |
| **Type** | Mixed: `AvBg`, `AvNoise`, `Footer` are Server; `Nav` is Client (needs `usePathname`, `useAuth`) |
| **Acceptance** | `AvBg` renders `.av-bg` div; `AvNoise` renders `.av-noise` div; `Nav` renders sticky bar with logo, "Biblioteca" and "Salón" links with active highlighting via `usePathname()`, coin counter (static), auth button (login link or user name from context), hamburger menu on mobile; `Footer` renders copyright with current year |

---

- [x] Task 4 complete

### Task 4: Root Layout + Routing Shell

**Description**: Modify the root layout to wrap content with shared components, and replace the default home page with a redirect to `/biblioteca`.

| Field | Value |
|-------|-------|
| **Files** | `app/layout.tsx` (modify), `app/page.tsx` (modify) |
| **Dependencies** | Task 3 (needs AvBg, AvNoise, Nav, Footer components) |
| **Est. Lines** | ~55 |
| **Type** | Server (layout), Server (page with `redirect()`) |
| **Acceptance** | Root layout wraps `<body>` with `<AvBg/> <AvNoise/> <AuthProvider><Nav/></AuthProvider> <main>{children}</main> <Footer/>`; root page redirects to `/biblioteca` via `redirect()` from `next/navigation`; all existing CSS classes remain functional |

---

- [x] Task 5 complete

### Task 5: Biblioteca Page

**Description**: Create the game library page with search, category filter, responsive card grid, and tilt effect.

| Field | Value |
|-------|-------|
| **Files** | `app/biblioteca/page.tsx` (create), `app/biblioteca/_components/LibraryClient.tsx` (create), `app/biblioteca/_components/GameCard.tsx` (create) |
| **Dependencies** | Task 1 (data layer), Task 4 (layout shell) |
| **Est. Lines** | ~205 |
| **Type** | Server page → Client components |
| **Acceptance** | Grid renders all 8 games; search filters by name; empty search shows "No se encontraron juegos"; category chips filter grid; "All" clears filter; cards tilt on hover via mouse-move; grid is responsive (1 col at 375px, 4 cols at 1280px+); each card shows cover art, title, category badge, and score badge |

---

- [x] Task 6 complete

### Task 6: Detalle Page

**Description**: Create the game detail page with cover, description, stats strip, leaderboard, and play button.

| Field | Value |
|-------|-------|
| **Files** | `app/detalle/[id]/page.tsx` (create), `app/detalle/[id]/_components/DetailClient.tsx` (create), `app/detalle/[id]/_components/Leaderboard.tsx` (create) |
| **Dependencies** | Task 1 (data layer), Task 4 (layout shell) |
| **Est. Lines** | ~158 |
| **Type** | Server page → Client components |
| **Acceptance** | Cover image and description render for valid game ID; stats strip shows plays, best score, difficulty; leaderboard shows top 10 scores sorted descending with rank, name, score, date; invalid ID shows "Juego no encontrado" with link to `/biblioteca`; "Jugar" button navigates to `/player/[id]` |

---

- [x] Task 7 complete

### Task 7: Player Page

**Description**: Create the game player page with CRT screen, HUD, pause overlay, game over modal, and score persistence.

| Field | Value |
|-------|-------|
| **Files** | `app/player/[id]/page.tsx` (create), `app/player/[id]/_components/GamePlayer.tsx` (create), `app/player/[id]/_components/CRTScreen.tsx` (create), `app/player/[id]/_components/HUD.tsx` (create), `app/player/[id]/_components/GameOverModal.tsx` (create) |
| **Dependencies** | Task 1 (data layer), Task 4 (layout shell) |
| **Est. Lines** | ~308 |
| **Type** | Server page → Client components |
| **Acceptance** | CRT screen renders with scanline overlay and neon bezel; HUD shows Score: 0, Lives: 3, Level: 1, Player Name from auth context; Escape key toggles pause overlay with "PAUSA" and "Continuar" button; Game over modal shows "GAME OVER", final score, "Jugar de nuevo" and "Salir" buttons; score saves to `localStorage('av_scores')` with `{ gameId, score, playerName, timestamp }`; score persists across page reload |

---

- [x] Task 8 complete

### Task 8: Auth Page

**Description**: Create the authentication page with login/register tabs, form fields, guest mode, and social login stubs.

| Field | Value |
|-------|-------|
| **Files** | `app/auth/page.tsx` (create), `app/auth/_components/AuthClient.tsx` (create) |
| **Dependencies** | Task 2 (AuthContext), Task 4 (layout shell) |
| **Est. Lines** | ~125 |
| **Type** | Server page → Client component |
| **Acceptance** | Two tabs: "Iniciar Sesión" and "Registrarse"; login form has username + password; register form has username + email + password; login saves user to AuthContext and `localStorage('av_user')`, redirects to `/biblioteca`; "Continuar como invitado" sets role to "guest" and redirects; Google and GitHub buttons render with disabled/no-implemented state; register form shows terms notice "Al registrarte aceptas los Términos y Condiciones" |

---

- [x] Task 9 complete

### Task 9: Salón de la Fama Page

**Description**: Create the Hall of Fame page with game selector tabs, podium (top 3), ranked score table (12 entries), user highlight, and staggered row animation.

| Field | Value |
|-------|-------|
| **Files** | `app/salon/page.tsx` (create), `app/salon/_components/HallClient.tsx` (create), `app/salon/_components/Podium.tsx` (create), `app/salon/_components/ScoreTable.tsx` (create) |
| **Dependencies** | Task 1 (data layer), Task 2 (AuthContext for user highlight), Task 4 (layout shell) |
| **Est. Lines** | ~225 |
| **Type** | Server page → Client components |
| **Acceptance** | Game selector tabs render for each game, first selected by default; switching tabs updates podium and score table; podium shows gold/silver/bronze positions with player name and score; ranked table shows 12 entries with rank, player, score, date sorted descending; authenticated user's row is highlighted; if user's score not in top 12, "Tu puntaje: {score}" entry appears below table; rows animate in with staggered delay |

---

## Review Workload Forecast

| Metric | Value |
|--------|-------|
| **Estimated total lines changed** | ~1,432 |
| **Exceeds 400 lines (chained PR threshold)?** | **Yes** — 1,432 > 400 |
| **Exceeds 800 lines (review budget)?** | **Yes** — 1,432 > 800 |
| **Recommended PR strategy** | **Chained** — split into 3 PRs |

### Recommended Chain

| Chain | Tasks | Est. Lines | Rationale |
|-------|-------|------------|----------|
| **PR 1: Foundation** | Task 1 + Task 2 + Task 3 + Task 4 | ~411 | Data layer, auth, shared components, layout — the skeleton every page depends on |
| **PR 2: Browse & Detail** | Task 5 + Task 6 + Task 8 | ~488 | Biblioteca, Detalle, and Auth pages — the browse-and-view experience |
| **PR 3: Play & Hall** | Task 7 + Task 9 | ~533 | Player screen and Hall of Fame — the interactive and competitive features |

### Risk Notes

- **Task 7 (Player)** is the highest-risk task due to complex state management (score/lives/level ticker, pause/resume, game over flow, localStorage persistence) and the most files (5 components).
- **Task 9 (Salón)** has moderate risk from the staggered animation, user highlight logic, and "your score" fallback row.
- **Task 5 (Biblioteca)** has a moderate-risk tilt effect that requires mouse-move tracking per card.
- All tasks depend on the existing `globals.css` (955 lines of retro CSS) — no new CSS files needed.
- No test runner is installed (per `openspec/config.yaml`), so verification is manual visual inspection.

---

## Dependency Graph

```
Task 1 (Data) ──┬── Task 5 (Biblioteca)
                 ├── Task 6 (Detalle)
                 └── Task 7 (Player)

Task 2 (Auth) ──┬── Task 3 (Shared Layout)
                ├── Task 8 (Auth Page)
                └── Task 9 (Salón)

Task 3 ──→ Task 4 (Layout Shell)
Task 4 ──→ Task 5, Task 6, Task 7, Task 8, Task 9
```

**Critical path**: Task 1 + Task 2 → Task 3 → Task 4 → (Task 5, Task 6, Task 7, Task 8, Task 9)

Tasks 5–9 are parallelizable after Task 4 is complete.

---

## Execution Order

1. **Task 1** — Data layer (no deps)
2. **Task 2** — Auth Context (no deps, parallel with Task 1)
3. **Task 3** — Shared layout components (depends on Task 2)
4. **Task 4** — Root layout + routing shell (depends on Task 3)
5. **Task 5** — Biblioteca page (depends on Task 1, Task 4)
6. **Task 6** — Detalle page (depends on Task 1, Task 4)
7. **Task 7** — Player page (depends on Task 1, Task 4)
8. **Task 8** — Auth page (depends on Task 2, Task 4)
9. **Task 9** — Salón de la Fama page (depends on Task 1, Task 2, Task 4)
```

Tasks 5–9 can be executed in any order after their dependencies are met.

---

## Review Workload Forecast

| Metric | Value |
|--------|-------|
| **Estimated total lines changed** | ~1,432 |
| **Exceeds 400 lines (chained PR threshold)?** | **Yes** — 1,432 > 400 |
| **Exceeds 800 lines (review budget)?** | **Yes** — 1,432 > 800 |
| **Recommended PR strategy** | **Chained** — 3 PRs |

### Chain Strategy

| PR | Tasks | Est. Lines | Description |
|----|-------|------------|-------------|
| **PR 1: Foundation** | 1, 2, 3, 4 | ~411 | Data layer, auth context, shared components, root layout — the skeleton |
| **PR 2: Browse & Auth** | 5, 6, 8 | ~488 | Biblioteca, Detalle, and Auth pages |
| **PR 3: Play & Compete** | 7, 9 | ~533 | Player screen and Hall of Fame |

Each PR stays under 800 lines (review budget). PR 3 is the highest risk due to complex player state management.

---

## Risk Assessment

| Risk | Task(s) | Impact | Mitigation |
|------|---------|--------|------------|
| Complex state machine (score/lives/level ticker, pause/resume, game over) | Task 7 | High | Keep state local to `GamePlayer`, use `useReducer` if state transitions grow complex |
| Mouse-move tilt effect per card | Task 5 | Low | Use `onMouseMove` on each card, clamp rotation to ±5°, debounce not needed |
| Staggered animation timing | Task 9 | Low | CSS `animation-delay` with inline style per row index |
| Auth context + localStorage sync | Task 2, Task 8 | Medium | Initialize from localStorage on mount; handle SSR mismatch with `useEffect` |
| Next.js 16 API differences | All | Medium | Read `node_modules/next/dist/docs/` before writing any code per AGENTS.md |
