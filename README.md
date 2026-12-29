# papayawataamle.com

Website of Ghanaian stand-up comedian Papa Yaw Ataamle. Next.js, Tailwind CSS, and a
Sanity editor at `/studio`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Connect the editor

Until this is done, the site shows the built-in content in `app/content/defaults.ts`.

On Windows, if PowerShell says "running scripts is disabled on this system", type
`npx.cmd` and `npm.cmd` instead of `npx` and `npm`.

1. Create a free Sanity project. This opens a browser to log in or sign up:

   ```bash
   npx sanity login
   npx sanity organizations create --name "Papa Yaw Ataamle"
   npx sanity projects create "Papa Yaw Ataamle" --organization <id from above> --dataset production --dataset-visibility public
   ```

2. Copy `.env.example` to `.env.local` and fill in the project ID it prints.

3. Allow the site to talk to the project:

   ```bash
   npx sanity cors add http://localhost:3000 --credentials
   npx sanity cors add https://papayawataamle.com --credentials
   npx sanity cors add https://www.papayawataamle.com --credentials
   ```

4. Copy the current content and photos into the editor. Run this once:

   ```bash
   npm run cms:seed
   ```

5. In Vercel, add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`
   under Settings, Environment Variables, then redeploy.

6. Invite Papa Yaw at [sanity.io/manage](https://www.sanity.io/manage), under Members.

## Update the site

Go to `papayawataamle.com/studio` on a phone or computer and log in. Change something,
press **Publish**, and wait about a minute. If the page still looks the same, reload it once
more: the first visit after a change can show the old version.

| To change | Open |
| --- | --- |
| Shows and flyers | Shows. Past dates move to "Past shows" by themselves. |
| Gallery | Photos. Add several at once, drag to reorder. |
| Clips and full videos | Videos. Paste the YouTube link. |
| Brand partners | Brand partners |
| Bio, numbers, stages, TV and radio | About page |
| Main photo, tagline, award panel, WhatsApp, socials | Home page and contact |

## Where things are

- `app/(site)`: the pages
- `app/content`: what the pages show. `index.ts` picks the editor or the built-in content
- `sanity`: the editor's forms
- `scripts/seed-cms.ts`: copies the built-in content into the editor

Contact form messages go through Formspree (`app/components/ContactForm.tsx`).
