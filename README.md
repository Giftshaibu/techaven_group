# TECHAVEN GROUP
Run npm ci and npm run build with Node 22.13 or later. Serve dist over HTTP. The HTML route files are generated output.

- src/pages contains the React page components. src/routes.json controls titles, descriptions and feature scripts.
- src/Shell.jsx and src/UI.jsx contain the shared layout, React Native Web controls and galleries. The build aliases react-native to react-native-web.
- src/theme.js applies the saved theme before first paint. assets/theme.css contains the screen and print rules.
- src/interactions.js, src/billing.js, builder.js and currency.js retain browser-specific form, print and currency logic. The quote builder uses catalog.json and the dated rates.json fallback.
- The billing API is separate. The production lead endpoint accepts the deployed marketing origin only.

This is a web application. Browser controls and external links would need platform adapters for iOS or Android builds.
