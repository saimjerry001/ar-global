# AR Global — Next.js site

Fast, coded version of the AR Global website (homepage with live send-money calculator, features, images, testimonials).

## Run locally
```
npm install
npm run dev     # http://localhost:3000
```

## Deploy on Vercel
1. Push this folder to a new GitHub repository.
2. On vercel.com → New Project → import that repo.
3. Vercel auto-detects Next.js → click Deploy.
4. Add your domain (anrpayonline.com) in Project → Settings → Domains, and point the DNS as Vercel instructs.

## Structure
- `app/page.jsx` — homepage (all sections + calculator)
- `app/globals.css` — full design system
- `app/layout.jsx` — fonts + shell

Next phases: /login, /register, user dashboard, admin dashboard, payments (real processor).
