# Multi Window Pro (fixed deployment layout)

## Correct layout
- `public/` contains browser files only.
- `netlify/functions/` contains Netlify Functions.
- `netlify/lib.js` is shared server-side code and is not published as a static asset.

## Deploy
1. Upload the contents of this folder to the root of your GitHub repository (not the enclosing folder).
2. Netlify: import the repository. `netlify.toml` sets Publish directory to `public` and Functions directory to `netlify/functions`.
3. Netlify Project configuration → Environment variables. Add:
   - `ADMIN_KEY`: private admin password (use at least 24 random characters).
   - `SESSION_SECRET`: different random secret (at least 32 characters).
   Set scope to Functions (or All scopes).
4. Trigger a fresh production deploy after setting the variables.
5. Open the site, expand Admin Console, enter ADMIN_KEY, press Create User Key. Copy the generated `MWPRO-...` key.
6. Sign out of admin panel (there is no admin login session) and use the generated user key in the main login field.

## Important distinctions
- `ADMIN_KEY` is not a user login key. It authorizes creating/listing/revoking user keys in Admin Console.
- A user key must be created by Admin Console first. A made-up key or the ADMIN_KEY in the user login field will be rejected.
- If you previously deployed the old flat layout, upload/replace with this folder layout and redeploy.
- Environment variable changes require a new deploy to apply.
- This app opens browser windows/tabs; it does not launch native Windows programs.
