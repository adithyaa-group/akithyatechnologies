# Akithya Technologies website (upgraded)

Next.js (App Router) + TypeScript. One site combining the Akithya Technologies course catalogue with the Akithya Solutions services: technology services, Education and Career Development, projects, FAQs, the course catalogue and a context-aware enquiry form. No login and no database: all content lives in the code and every enquiry is emailed through Web3Forms.

## What is on the site

| Section | Where |
|---|---|
| Home (two divisions, services, flagship programs, domains, how it works) | `src/app/page.tsx` |
| 6 services and a page for each | `src/lib/services.ts`, `src/app/services/` |
| Education and Career Development (5 areas) | `src/lib/education.ts`, `src/app/education/page.tsx` |
| 57-course catalogue, search, filters, domain pages, course pages | `data/courses.json`, `src/app/courses/`, `src/app/domains/` |
| Projects (empty until you add some) | `src/lib/projects.ts` |
| FAQs (also published as structured data) | `src/lib/faqs.ts` |
| 12 enquiry types, context-aware form, reference number | `src/components/EnquiryForm.tsx`, `src/lib/enquiry-types.ts`, `src/app/contact/page.tsx` |
| Web3Forms access key | `src/lib/web3forms.ts` |
| Logos | `public/brand/emblem.png`, `wordmark.png` |
| Colours and fonts | top of `src/app/globals.css` |

Enquiry forms fill themselves in from where the visitor came from: a service page selects that service, a course page selects Programming and Technical Training plus the course, and Education buttons select the matching type. Each enquiry gets a reference number (like `AKT-2612-K7M4P`) shown on screen and included in your email. Nothing is stored on the website, so your Web3Forms inbox is the record.

Optional settings (environment variables, see `render.yaml`): `SITE_URL`, `CONTACT_EMAIL`, `CONTACT_PHONE`, `CONTACT_WHATSAPP`, `CONTACT_ADDRESS`, `ANNOUNCEMENT`, `SOCIAL_LINKEDIN` and similar, `GA_MEASUREMENT_ID`, `LEGAL_APPROVED`.

## 1. Run locally in VS Code

Needs Node.js 20.9 or newer (`node -v`).

1. Unzip, then **File > Open Folder** and choose `akithya-website`.
2. Open the terminal (``Ctrl+` ``) and run:

```bash
npm install
npm run dev
```

3. Open http://localhost:3000.

The enquiry form sends real emails, including when you run the site locally.

Before deploying, test the production build:

```bash
npm run build
npm start
```

## 2. Where enquiries arrive

The form sends from the visitor's browser to [Web3Forms](https://web3forms.com), which emails each enquiry to the address registered for the access key. Check spam the first time.

- The access key is in `src/lib/web3forms.ts`. To change the inbox, create a key for the new address and replace it. Web3Forms keys are designed to be public.
- No environment variables are needed for the form.
- Web3Forms accepts browser submissions on its free plan. Server-side calls need a paid plan, so the site has no enquiry API.
- To restrict spam further, review the options in your Web3Forms dashboard. Check its plan limits for monthly volume.

## Deploy on Netlify

Push to the linked GitHub repository. Netlify detects Next.js and builds with `npm run build`. Redeploy after changing any environment variable.

## 3. Deploy on Render

1. Push the folder to a GitHub repository:

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/akithya-website.git
git push -u origin main
```

2. In Render: **New > Blueprint**, pick the repository. Render reads `render.yaml`.
3. Fill in the environment variables (see `.env.example`). Blank ones can be added later.
4. After the first deploy, open the site and send a test enquiry. Confirm it arrives.
5. For a custom domain, add it under **Settings > Custom Domains**, set `SITE_URL` to it and redeploy.

Changing any environment variable needs a redeploy, because most pages are built ahead of time.

The free plan sleeps when idle, so the first visit afterwards is slow. Use a paid instance for the live business site.

## 4. Edit courses

Courses live in `data/courses.json`. The build fails on invalid data or duplicate codes.

All 57 catalogue offerings are loaded. To edit many at once:

1. Open `data/courses.csv` in Excel or Google Sheets, edit it and save as CSV (UTF-8).
2. Keep **all** courses in the file. The import replaces the list.
3. Run `npm run import:courses -- data/courses.csv`.
4. Check with `npm run dev`, commit and push.

For a single change, edit `data/courses.json` directly. The CSV is not updated automatically.

| Column | Value |
| --- | --- |
| code | Unique 3 letters |
| type | `flagship` or `short` |
| durationDays | `30`, `45` or `365` |
| domain | A catalogue domain label. `src/lib/domains.ts` groups them into domain pages |
| status | Fixed, Optional or Program Offering |
| published | `false` hides the course |
| outcomes, curriculum, tools | Separate items with `\|`. Write a module as `Name: topics` |

## 5. Operations

- **Rollback:** Render dashboard > service > Events > Rollback on an earlier deploy.
- **Backups:** Git holds the site and course data. Keep the enquiry emails in a backed-up inbox.
- **Monitoring:** `/api/health` is the health check. Turn on Render failure notifications, and send a test enquiry monthly, since delivery failures show only in the visitor's browser.
- **Updates:** run `npm outdated` and `npm audit` monthly.
- **Spam protection:** hidden `botcheck` field plus Web3Forms' own filtering. Form validation runs in the browser.

## 6. Confirm before launch

- [ ] Course overviews, curricula, tools, prerequisites and outcomes approved by the academic team (the catalogue does not contain them)
- [ ] Hero headline and page copy approved
- [ ] Contact details and enquiry owner confirmed
- [ ] Privacy notice and terms approved, retention period added, then `LEGAL_APPROVED=true`
- [ ] Test enquiry received on the live site

Not built, pending business decisions: Services page, learning paths, CMS/admin login, flagship comparison view, catalogue PDF download.
