# Task Plan: Home Screen Redesign (OTA-Safe)

## Goal
Redesign ONLY the Home screen as a JS-only change adhering strictly to the user prompt and OTA guard rules:
- No native code, no android/ios folders, no app.json native fields, no runtimeVersion.
- Add or upgrade no dependencies.
- Change no logic, API calls, state, navigation structure, route names or props contracts.
- Exact theme file (`theme.js`) with colors: background `#0D0E10`, cards `#191A1D`, secondary surfaces `#292A2D`, primary text `#F1EFEA`, secondary text `#999A9D`, brand accent coral `#D97757`.
- Coral strictly used only for active bottom-tab icon/label, small accents like primary button or progress bars, and nothing else.
- Layout top-to-bottom:
  1. Header with logo, search, notifications, avatar.
  2. Hero carousel (featured movie, second slot is a live match instead of Love Match).
  3. Row of 5 shortcuts (Music, Movies, Live with football icon, Wallpapers, Downloads) as quiet `#292A2D` tiles.
  4. Continue Listening row with progress bar in coral.
  5. Live Matches horizontal row showing league, both teams, kickoff time and small red LIVE badge.
  6. Popular Movies row with titles placed below or on dark gradient.
  7. Shared Playlists row.
  8. Love Match as a single card lower on page.
  9. Persistent mini player above bottom tab bar of Home, Explore, Library, Social, More (coral only on active Home tab).
- Touch targets >= 44pt, spacing from one scale, cheap opacity/transform animations, flex/percentage widths.

## Steps
1. Create `theme.js` containing the exact color constants, spacing scales, typography, and radii.
2. Refactor `screens/HomeScreen.js` (and associated child UI components if needed without altering props/logic) to apply the new layout, typography, touch targets, and theme colors.
3. Run `npx expo export --platform android --no-bytecode` after edits to verify bundling.
4. Commit only on successful bundle.
