# WhatsNext

Career exploration and AI guidance for Indian students. The app uses React, Vite, Express, TypeScript and PostgreSQL. The starter database includes 140 careers.

## Windows x64 development

Use Node.js 22.14 or newer with npm. Run these PowerShell commands from the repository root on a fresh clone.

~~~powershell
npx.cmd -y pnpm@10 install --frozen-lockfile --ignore-scripts
New-Item -ItemType Directory -Force .local
Copy-Item scripts/windows/dependencies.json .local/package.json
Copy-Item scripts/windows/start.mjs,scripts/windows/serve.mts .local
npm.cmd install --prefix .local --ignore-scripts
node .local/start.mjs
~~~

Open http://127.0.0.1:5173 after startup. On subsequent runs use only the last command. The launcher initializes a local PostgreSQL database and seeds it on first use. Keep the .local directory private and back it up separately.

## Local settings

- Add GEMINI_API_KEY to .local/.env.local for AI chat. Optionally set GEMINI_MODEL. Chat sends the question and recent messages to the configured provider.
- The launcher generates ADMIN_SECRET_KEY in that same file if missing. Use its value to log in at /admin.
- Set VITE_UPI_ID in artifacts/whatsnext/.env.local to enable the payment QR code. It is visible to visitors. Never place secrets in VITE_ variables.
- Restart the launcher after changing settings. Keep credentials out of source files and commits.

This launcher is for local development. Review authentication, payment verification and deployment settings before hosting publicly.
