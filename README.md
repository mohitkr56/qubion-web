# QUBION Edu | IT Career Learning

React (Vite) learning site for practical IT career pathways and free starter practice in Java, web development, and React. Free to host on Cloudflare Pages; optional account access is provided by Supabase Auth.

## Run on your computer

```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Configure accounts

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to the project URL and public anon key from Supabase.
3. Run `supabase/profiles.sql` in the Supabase SQL editor to create the profiles table and its owner-only access policies.
4. Enable the Google, GitHub, and email providers you want to use in Supabase Auth.
5. Set `features.login` to `true` in `src/config/rollout.js`.
6. In Supabase Auth URL configuration, allow your local and deployed app URLs, including the `/auth/callback` path.
7. Restart the Vite dev server after changing environment variables.

Keep `.env.local` private. Without both Vite variables, account routes stay hidden and the rest of the site remains available.

## Configure QUBI AI Chat

QUBI Chat uses a Supabase Edge Function to call OpenAI. The OpenAI API key must never be added to a `VITE_` variable or browser code.

1. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` for local development and in the website host's build environment for production. These are the existing browser-safe Supabase project URL and anon key.
2. In the Supabase Dashboard for that project, open **Edge Functions > Secrets** and add:
   - `OPENAI_API_KEY`: an API key from your OpenAI account.
   - `QUBI_CHAT_ALLOWED_ORIGINS`: comma-separated website origins, including `http://localhost:5173` for local development and your production origin (for example, `https://www.example.com`). Use origins with `https://` and no trailing slash.
   - `OPENAI_MODEL` is optional; it defaults to `gpt-4o-mini`.
3. Install and authenticate the Supabase CLI, then deploy this repository's function to the same project: `supabase functions deploy qubi-chat --project-ref <PROJECT_REF>`.
4. Rebuild and deploy the website after setting its two `VITE_SUPABASE_*` values.

The function validates request size and message roles and keeps the model key server-side. If the function, provider key, or provider is unavailable, the chat reports that it cannot answer instead of displaying a fabricated reply. Provider usage limits and billing are controlled in your OpenAI account.

## Change the content

Open `src/data/courseCatalog.js` to edit the IT career pathways and `src/data/site.js` to edit QUBION Edu copy and contact details.
Update contact details as needed:

1. `whatsapp`: your number with country code, no + or spaces (example `919876543210`)
2. `phoneDisplay`, `email`, `city`

## Build for production

```bash
npm run build      # creates the dist/ folder
npm run preview    # test the built site locally
```

## Put it live for free (Cloudflare Pages)

1. Push this project to a private GitHub repo.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Pick the repo. Build command: `npm run build`. Output directory: `dist`.
4. Save and deploy. You get a free `yourname.pages.dev` address.

Every `git push` to `main` updates the live site automatically.

## Project structure

```
src/
  data/courseCatalog.js active IT career pathways
  data/dailyMcqs.js   Java, web development, and React practice sets
  components/         IT pathways, daily practice, Header, Contact, Footer
  index.css           all styling
```

The public website is a static Vite app; QUBI Chat's server-side integration lives in `supabase/functions/qubi-chat/`.
