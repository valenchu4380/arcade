# arcadebot-mvp — Delta Specs

All capabilities listed here are **NEW** — no existing specs to modify.

---

## game-library

### Requirement: Game Grid Display

The system MUST render all games from the data layer in a responsive card grid on `/biblioteca`. Each card SHALL display cover art, title, and category badge.

- GIVEN the user navigates to `/biblioteca`
- WHEN the page loads
- THEN all 8 seeded games SHALL appear in a grid layout
- AND each card SHALL show cover, title, and category

### Requirement: Search by Name

The system MUST filter the grid by user text input. An empty search SHALL restore the full grid.

- GIVEN the grid shows all games
- WHEN the user types a game name in the search field
- THEN only games with matching names SHALL display
- AND clearing the search SHALL restore all games

### Requirement: Empty Search State

The system MUST show a "no results" message when search matches zero games.

- GIVEN the user has typed a query matching no games
- THEN a fallback message SHALL display (e.g., "No se encontraron juegos")

### Requirement: Category Filter

The system MUST filter the grid by selected category.

- GIVEN the grid is displayed
- WHEN the user selects a category filter
- THEN only games in that category SHALL appear
- AND selecting "All" SHALL clear the filter

### Requirement: Card Tilt Effect

Each game card SHOULD apply a subtle 3D tilt transform on hover.

- GIVEN a game card is rendered
- WHEN the user hovers over it
- THEN the card SHALL tilt slightly following cursor position
- AND the effect SHALL be purely visual (no functional impact)

### Requirement: Mobile Responsive Grid

The grid SHALL adapt between 1 column (375px) and 4 columns (1280px+).

- GIVEN the viewport is 375px wide
- THEN the grid SHALL display 1 column
- GIVEN the viewport is 1280px+
- THEN the grid SHALL display 4 columns

---

## game-detail

### Requirement: Game Cover and Description

The system MUST render the selected game's cover image and full description at `/detalle/[id]`.

- GIVEN a valid game ID
- WHEN the user navigates to `/detalle/[id]`
- THEN the cover image SHALL display at full width
- AND the description SHALL render below the cover

### Requirement: Stats Strip

The system MUST display a stats strip with plays count, best score, and difficulty.

- GIVEN the game detail page loads
- THEN a stat strip SHALL show "Jugado {N} veces", "Mejor puntaje: {score}", and difficulty badge
- AND each stat SHALL be populated from the data layer

### Requirement: Leaderboard (Top 10)

The system MUST render a leaderboard of the top 10 scores for the game, sorted descending.

- GIVEN the detail page for a game with seeded scores
- THEN a leaderboard table SHALL display top 10 entries
- AND each row SHALL show rank, player name, score, and date
- AND scores SHALL be sorted highest to lowest

### Requirement: Invalid ID Fallback

The system MUST show a fallback UI for invalid or missing game IDs.

- GIVEN the user navigates to `/detalle/9999`
- WHEN no game matches that ID
- THEN a "Juego no encontrado" message SHALL display
- AND a link to `/biblioteca` SHALL be provided

### Requirement: Play Button

The system MUST provide a "Jugar" button that navigates to `/player/[id]`.

- GIVEN the game detail page is rendered
- WHEN the user clicks "Jugar"
- THEN the browser SHALL navigate to `/player/[id]`

---

## game-player

### Requirement: CRT Screen with Neon Bezel

The system MUST render a CRT-styled screen area with neon bezel effect at `/player/[id]`.

- GIVEN the user navigates to `/player/[id]`
- THEN a CRT screen container SHALL display with scanline overlay and neon border
- AND the screen area SHALL be centered and visually distinct

### Requirement: HUD Display

The system MUST display a HUD showing Score, Lives, Level, and Player Name.

- GIVEN the player page loads
- THEN the HUD SHALL show Score: 0, Lives: 3, Level: 1, Player Name from auth context
- AND the HUD SHALL be overlaid on or beside the CRT screen

### Requirement: Pause/Resume Overlay

The system MUST toggle a pause overlay when the user presses Escape or clicks the pause button.

- GIVEN the player screen is active
- WHEN the user presses Escape or clicks the pause icon
- THEN a "PAUSA" overlay SHALL appear over the screen
- AND clicking "Continuar" or pressing Escape again SHALL dismiss it

### Requirement: Game Over Modal

The system MUST show a game over modal with final score when triggered.

- GIVEN the player screen is active
- WHEN the game over trigger fires
- THEN a modal SHALL display with "GAME OVER", final score, and two buttons
- AND the buttons SHALL be "Jugar de nuevo" and "Salir"

### Requirement: Score Save to localStorage

The system MUST persist the final score to localStorage on game over.

- GIVEN the game over modal is displayed
- THEN the final score SHALL be saved to a `arcadebot-scores` key in localStorage
- AND the saved entry SHALL include gameId, score, playerName, and timestamp

### Requirement: Score Persistence Verification

The saved score SHALL be retrievable from localStorage after page reload.

- GIVEN a game has ended and score was saved
- WHEN inspecting localStorage
- THEN `arcadebot-scores` SHALL contain the score entry

---

## user-auth

### Requirement: Login/Register Tabs

The system MUST render a tabbed form at `/auth` with Login and Register tabs.

- GIVEN the user navigates to `/auth`
- THEN two tabs SHALL display: "Iniciar Sesión" and "Registrarse"
- AND clicking a tab SHALL switch the form fields

### Requirement: Login Form Fields

The login form SHALL include username and password inputs and a submit button.

- GIVEN the "Iniciar Sesión" tab is active
- THEN username and password fields SHALL be visible
- AND a submit button SHALL be present

### Requirement: Register Form Fields

The register form SHALL include username, email, and password inputs.

- GIVEN the "Registrarse" tab is active
- THEN username, email, and password fields SHALL be visible
- AND the email field SHALL NOT appear on the login form

### Requirement: Login Persistence

On login, the system MUST save user to AuthContext and localStorage.

- GIVEN the user submits valid login credentials
- THEN AuthContext SHALL store the username
- AND `arcadebot-user` SHALL be persisted to localStorage
- AND the user SHALL be redirected to `/biblioteca`

### Requirement: Guest Mode

The system MUST allow guest access that bypasses auth.

- GIVEN the user is on the auth page
- WHEN the user clicks "Continuar como invitado"
- THEN AuthContext SHALL set role to "guest"
- AND the user SHALL be redirected to `/biblioteca`

### Requirement: Social Login Stubs

The system MUST render non-functional social login buttons for Google and GitHub.

- GIVEN the auth page is displayed
- THEN Google and GitHub buttons SHALL render
- AND clicking them SHALL NOT trigger any real auth flow
- AND a "no implementado" tooltip or disabled state MAY be shown

### Requirement: Terms Acceptance

The system MUST display a terms acceptance notice on the register form.

- GIVEN the register form is displayed
- THEN a notice SHALL state "Al registrarte aceptas los Términos y Condiciones"
- AND it SHALL be visible text (not a checkbox or interactive control)

---

## hall-of-fame

### Requirement: Game Selector Tabs

The system MUST render game selector tabs at `/salon` to switch between games.

- GIVEN the user navigates to `/salon`
- THEN tabs for each game SHALL display
- AND the first game SHALL be selected by default

### Requirement: Score Switching

Selecting a different game SHALL update displayed scores.

- GIVEN one game's scores are shown
- WHEN the user clicks a different game tab
- THEN the podium and score table SHALL update for the selected game

### Requirement: Podium (Top 3)

The system MUST render a podium with gold, silver, and bronze positions for the top 3 scores.

- GIVEN scores are displayed for a game
- THEN a podium SHALL show position 1 (gold), position 2 (silver), and position 3 (bronze)
- AND each position SHALL show player name and score

### Requirement: Ranked Score Table (12 Entries)

The system MUST display a ranked table of 12 scores below the podium.

- GIVEN the hall of fame is displayed
- THEN a table SHALL list 12 entries with rank, player, score, and date
- AND entries SHALL be sorted by score descending

### Requirement: Your Score Section (Logged In)

When a user is logged in, the system MUST highlight their rank row in the score table.

- GIVEN the user is authenticated
- AND their score appears in the table
- THEN their row SHALL be visually highlighted (e.g., distinct background or badge)
- AND if their score is not in the top 12, a "Tu puntaje: {score}" entry SHALL appear below the table

### Requirement: Staggered Row Animation

Table rows SHOULD animate in with a staggered delay.

- GIVEN the score table is rendered
- THEN each row SHALL appear with a slight sequential delay
- AND the effect SHALL be purely cosmetic

---

## shared-layout

### Requirement: Sticky Navigation

The system MUST render a sticky nav bar at the top of every page.

- GIVEN any page is loaded
- THEN a nav bar SHALL be fixed to the top
- AND it SHALL remain visible on scroll

### Requirement: Logo and Nav Links

The nav bar SHALL display the Arcade Vault logo, "Biblioteca", and "Salón" links.

- GIVEN the nav bar is rendered
- THEN the logo SHALL appear on the left
- AND links for "Biblioteca" (`/biblioteca`) and "Salón" (`/salon`) SHALL appear

### Requirement: Active Link Highlight

The current route's nav link SHALL be visually highlighted.

- GIVEN the user is on `/biblioteca`
- THEN the "Biblioteca" link SHALL have an active style

### Requirement: Coin Counter

The nav bar SHALL display a coin counter (static value from mock data).

- GIVEN the nav bar is rendered
- THEN a coin icon with a count SHALL display

### Requirement: Auth Button

The nav bar SHALL show a login button or the current user's name based on auth state.

- GIVEN no user is logged in
- THEN an "Iniciar Sesión" button SHALL link to `/auth`
- GIVEN a user is logged in
- THEN the user's name SHALL display instead

### Requirement: Mobile Hamburger Menu

On mobile viewports, the nav SHALL collapse into a hamburger menu with slide-in panel.

- GIVEN the viewport is narrow (< 768px)
- THEN a hamburger icon SHALL replace the inline nav links
- AND clicking it SHALL slide in a panel with the nav links
- AND clicking the close button or a link SHALL close the panel

### Requirement: Footer with Copyright

The system MUST render a footer with copyright text on every page.

- GIVEN any page is loaded
- THEN a footer SHALL display at the bottom with "© {year} Arcade Vault. Todos los derechos reservados."

### Requirement: AuthContext Provider

The system MUST wrap the application in an AuthContext Provider that exposes user state and login/logout/guest actions.

- GIVEN the app renders
- THEN AuthContext SHALL provide `{ user, login, logout, loginAsGuest, isAuthenticated }`
- AND the context SHALL initialize from localStorage on mount
