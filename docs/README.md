# TECHAVEN GROUP South Africa

Start with the [project specification](spec.md), [design system](design.md) and [agent handoff](agent-handoff.md).

Use Node.js 22.13+ on the 22 LTS line or Node 24 with npm. Run commands at the repository root.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the locked dependency versions |
| `npm run dev` | Open the development site at http://localhost:3000 |
| `npm run lint` and `npm run typecheck` | Check source and types |
| `npm test` | Check pricing and business rules |
| `npm run build` and `npm start` | Build and serve the production site |
| `npm run test:e2e` | Exercise the production build with Playwright |

Deploy the Next.js server with its public assets and dependencies. Keep the public marketing origin on the billing service's allowlist. The original static release is available from Git at `34d03a9`.

## Local verification

Install Chromium once with `npx playwright install chromium` or set `$env:PW_CHANNEL = "chrome"` in PowerShell to use installed Chrome. Build before running the browser suite. Playwright starts a production server on port 3171. For local editing use the dev server on port 3000. Local form tests intercept the external lead endpoint and disable the live FX request.

Keep the repository root as the deployment working directory. Serve the built site through Node with the host's assigned port. No application secret is required to render the site. Confirm the lead service allows the deployed origin. Never publish the old dist folder alongside the new server.

## Assets and acknowledgements

The site uses the existing Group logos, client marks and supplied editorial images. Public Sans ships locally via Fontsource. [Solar by 480 Design](https://www.figma.com/community/file/1166831539721848736) is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The icon generation script selects and renames the linear SVGs. The local button, dialog, input and textarea components are adapted from [shadcn/ui](https://ui.shadcn.com/).
