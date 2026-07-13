# Proposal: arcadebot-mvp — Port Reference Screens to Next.js App Router

## Intent

Port all 5 screens from the Arcade Vault React reference prototype to Next.js 16 App Router with Tailwind CSS v4. Visual-only MVP — no game logic, no backend, no real authentication.

## Scope

### In Scope
- **Biblioteca** — Game grid with search, category filters, card tilt effect
- **Detalle** — Game detail with cover, stats strip, leaderboard
- **Reproductor** — Player CRT screen, HUD, pause overlay, game over modal (UI only)
- **Auth** — Login/Register form with tabs, guest mode, social stubs
- **Salón de la Fama** — Hall of Fame with podium + ranked table
- **Navigation** — Nav bar + footer across all routes
- **Auth Context** — React Context with localStorage persistence (mock)
- **Data layer** — Typed constants: 8 games, categories, seeded scores
- **Responsive** — Mobile + desktop layouts

### Out of Scope
- Game logic engines
- Real authentication or backend API
- Database or persistent storage beyond localStorage
- Multiplayer or online leaderboards
- Test suites (no test framework installed)
- Route transitions or complex animations

## Capabilities

### New Capabilities
- `game-library`: Browse, search, and filter game grid
- `game-detail`: Game detail page with stats and leaderboard
- `game-player`: CRT player screen with HUD (UI simulation)
- `user-auth`: Login/register with localStorage persistence
- `hall-of-fame`: Podium display + ranked score table

### Modified Capabilities
None — this is the first change; no existing specs to modify.

## Approach

Five route groups under `app/`: `biblioteca`, `detalle/[id]`, `player/[id]`, `auth`, `salon`. Each screen page delegates interactivity to a Client component. Shared root layout wraps Nav, AuthProvider, and Footer. Data layer in `lib/types.ts` + `lib/data.ts` as typed constants. Auth via React Context + localStorage (same pattern as the prototype). Design tokens and retro CSS classes are already in `globals.css` (~950 lines) — components use those directly.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `app/layout.tsx` | Modified | Wrap children with Nav, Footer, AuthProvider |
| `app/page.tsx` | Modified | Redirect to `/biblioteca` |
| `app/biblioteca/` | New | Library page + LibraryClient + GameCard |
| `app/detalle/[id]/` | New | Detail page + DetailClient + Leaderboard |
| `app/player/[id]/` | New | Player page + CRTScreen + HUD + GameOverModal |
| `app/auth/` | New | Auth page (login/register tabs) |
| `app/salon/` | New | Hall page + Podium + ScoreTable |
| `lib/types.ts` | New | Game, Score, User type definitions |
| `lib/data.ts` | New | GAMES (8), CATS, seededScores() |
| `components/` | New | AvBg, AvNoise, Nav (Client), Footer, AuthContext |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| CSS class conflicts (retro globals.css vs Tailwind) | Medium | Prefix retro classes, avoid Tailwind collision |
| Next.js 16 async params API diff | Medium | Read `node_modules/next/dist/docs/` before dynamic routes |
| Prototype patterns incompatible with RSC | Low | Client boundary at page-level; server for layout/data |

## Rollback Plan

Remove the 5 new route directories and `components/`. Restore `app/layout.tsx` and `app/page.tsx` to boilerplate CRA state. Git `checkout` on modified files.

## Dependencies

- None — all assets (fonts, CSS, reference components) are in-repo.

## Success Criteria

- [ ] All 5 screens render at their routes
- [ ] Nav bar links navigate between screens correctly
- [ ] Auth persists username across page refreshes (localStorage)
- [ ] Each screen matches the reference prototype visually
- [ ] Responsive layout works at 375px (mobile) and 1280px (desktop)
