# Multi Window Pro — Netlify build hotfix

This layout keeps the three frontend files at the repository root to make replacing the existing GitHub files easier. During deployment Netlify copies them into `public/` before publishing, fixing the error "Deploy directory 'public' does not exist".

## Required repository layout
- Root: `index.html`, `app.js`, `styles.css`, `netlify.toml`, `package.json`
- `netlify/lib.js`
- `netlify/functions/activate.js`
- `netlify/functions/admin.js`
- `netlify/functions/heartbeat.js`

Upload/replace the files while preserving these paths. Remove the old root-level `activate.js`, `admin.js`, `heartbeat.js`, and `lib.js` after confirming their nested replacements are present.

Set Netlify environment variables `ADMIN_KEY` and `SESSION_SECRET` (different random secrets; SESSION_SECRET at least 32 characters), then trigger a new deploy. Ensure the Netlify build settings do not override the `netlify.toml` build command, publish directory, or functions directory.

Admin Key is entered in Admin Console to create User Keys. Only a generated User Key goes in the main login box.
