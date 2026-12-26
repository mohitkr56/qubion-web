# QUBION Technology website

React (Vite) static website. No backend needed. Free to host on Cloudflare Pages.

## Run on your computer

```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Change the content

Open `src/data/site.js`. All text, services, products and contact details are there.
Change these three first:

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
  data/site.js        all editable text
  components/         Header, Hero, Services, Products, Process, Contact, Footer
  index.css           all styling
public/favicon.svg
```

Later, a Java Spring Boot backend can be called from a new `src/api/` folder.
