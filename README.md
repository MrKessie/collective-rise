# Collective Rise

The website and admin dashboard for **Collective Rise**, a community-driven
initiative empowering African diaspora youth across Italy through health,
skill, enterprise, and partnership.

The site presents the eleven pillars of the Collective Rise ecosystem, gives each
public pillar its own page, and includes an admin area for the team to manage
events, podcast episodes, Founders' Showcase entries and the newsletter list.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript ·
Supabase (auth, Postgres, storage)

---

## Getting started

**Requirements:** Node.js 20.9 or newer, and a [Supabase](https://supabase.com) project
(only needed for the admin area; the public pages run without one).

```bash
git clone https://github.com/MrKessie/collective-rise.git
cd collective-rise
npm install
```

Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

Find both in the Supabase dashboard under **Project Settings → API**. Use the
public *anon* / *publishable* key, **never** the `service_role` / secret key:
anything prefixed `NEXT_PUBLIC_` is sent to the browser. `.env.local` is
git-ignored.

Then start the dev server:

```bash
npm run dev
```

The site runs at <http://localhost:3000>.

| Command         | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Development server with hot reload    |
| `npm run build` | Production build (also type-checks)   |
| `npm run start` | Serve the production build            |

---

## Setting up Supabase

1. Open the **SQL editor** in your Supabase project and run
   [`database/schema.sql`](database/schema.sql). It creates:
   - `events`, `podcast_episodes`, `founders`, `newsletter_subscribers`
   - `admins`, the list of users allowed into `/admin`
   - an `is_admin()` function
   - row-level security on every table (see [Access rules](#access-rules))
2. Create your user under **Authentication → Users**.
3. Make that user an admin:
   ```sql
   insert into admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
4. Recommended: turn off public sign-ups (**Authentication → Sign In / Providers**).
   Non-admins can't reach the dashboard anyway, but there's no reason to let
   strangers create accounts.

Sign in at <http://localhost:3000/admin/login>.

---

## Project structure

```
app/                    Routes (Next.js App Router)
  layout.tsx            Root layout: header, footer, site-wide metadata
  page.tsx              Home
  ecosystem/            All 11 pillars, rendered from data/pillars.ts
  about/ platform/ …    One folder per public page
  admin/
    login/              Admin sign-in (public)
    (protected)/        Admin pages; every page calls requireAdmin()
  sitemap.ts            Generates /sitemap.xml
auth/
  admin.ts              requireAdmin(): server-side admin check
  auth.ts               signIn / signOut / getSession (browser)
supabase/
  client.ts             Browser Supabase client
  server.ts             Server Supabase client (reads cookies)
proxy.ts                Refreshes the Supabase session on /admin requests
database/schema.sql     Tables, admin list and row-level security
data/pillars.ts         The 11 ecosystem pillars (single source of truth)
metadata/site.config.ts Site name, description, URL, header and footer links
components/             Header, PillarCard, IndexRail, admin sign-out button
footer/  mobile-nav/    Site footer and mobile menu
seo/sitemap.ts          Builds sitemap entries from the footer links
design-system/tokens.ts Colour, font and spacing tokens
animations/reveal.ts    Scroll-reveal hook
storage/storage.ts      Supabase Storage upload helpers
lib/utils.ts            Small shared utilities
```

`IndexRail`, the scroll-reveal hook, the design tokens and the storage helpers
are in place but not used by any page yet.

---

## Pages

**Public:** `/`, `/about`, `/ecosystem`, `/platform`, `/pulse-run`, `/podcast`,
`/training`, `/careers`, `/founders`, `/foundation`, `/youth`, `/partnerships`,
`/contact`

**Admin** (sign-in required): `/admin`, `/admin/events`, `/admin/podcast`,
`/admin/founders`, `/admin/newsletter`

Most pages are still placeholders with a heading and a line of text.

### Adding a public page

1. Create `app/<route>/page.tsx`.
2. Add it to a group in `footerLinkGroups` in
   [`metadata/site.config.ts`](metadata/site.config.ts). That one list drives both
   the footer and `/sitemap.xml`, so the page appears in both.
3. To show it in the header menu too, add its label to `navLinks` in the same file.
   The menu builds each link from the label (lowercased, each space becomes a hyphen),
   so "Pulse Run" links to `/pulse-run`. The label must match the route folder.

### Adding an admin page

Create it inside `app/admin/(protected)/` (the folder name in brackets doesn't
appear in the URL) and call `requireAdmin()` at the top of the page:

```tsx
import { requireAdmin } from '@/auth/admin';

export default async function AdminSomethingPage() {
  await requireAdmin('/admin/something');
  // ...
}
```

Do the same at the start of any Server Action that changes data. Then add the
page to the admin bar in `app/admin/(protected)/layout.tsx`.

---

## Access rules

Admin access is enforced in three places:

- **Each admin page** checks on the server that the visitor is signed in *and*
  listed in `admins`. This is the real gate. It's done per page rather than in
  the layout, because layouts don't re-run on client-side navigation.
- **[`proxy.ts`](proxy.ts)** keeps the sign-in session fresh and redirects
  signed-out visitors early. It's a convenience, not the security boundary.
- **Row-level security** in the database decides what the public key can read
  or change:

  | Table                                    | Anyone             | Admins       |
  | ---------------------------------------- | ------------------ | ------------ |
  | `events`, `podcast_episodes`, `founders` | read               | read & write |
  | `newsletter_subscribers`                 | subscribe (insert) | read & write |
  | `admins`                                 | none               | none         |

  `admins` is managed from the Supabase dashboard / SQL editor only.

---

## Configuration

- **Site name, description and URL:** [`metadata/site.config.ts`](metadata/site.config.ts).
  The URL is used for the sitemap and for link previews on social media.
  Check it matches the real domain before launch.
- **Link-preview image:** set to `/og-image.png`, which doesn't exist yet. Add
  it to `public/` (1200×630 px is the usual size).
- **`next.config.js`** turns off Next.js's automatic `AGENTS.md` generation.

---

## License

© 2026 Collective Rise. All rights reserved. Internal use only unless
otherwise licensed in writing by Collective Rise.
