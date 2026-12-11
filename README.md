# Akithya Technologies website

Next.js (App Router) + TypeScript. Public marketing site, course catalogue and enquiry form.

## 1. Run locally in VS Code

Needs Node.js 20.9 or newer (`node -v`).

1. Unzip, then **File > Open Folder** and choose `akithya-website`.
2. Open the terminal (``Ctrl+` ``) and run:

```bash
npm install
npm run dev
```

3. Open http://localhost:3000.

Enquiries sent locally with no delivery settings are saved to `.data/enquiries.jsonl`.

Before deploying, test the production build:

```bash
npm run build
npm start
```

In production mode the form shows an error until a delivery channel is set. This is deliberate, so a lead is never silently lost.
To test the success screen with `npm start`, add `ENQUIRY_SAVE_LOCAL=true` to `.env.local`.

## 2. Set up enquiry delivery

Render's free web services block SMTP ports, so the site delivers over HTTPS. Choose one or both.

**Google Sheet (no domain needed)**

1. Create a Google Sheet, then **Extensions > Apps Script**.
2. Paste `scripts/google-sheets-webhook.gs` and save.
3. **Deploy > New deployment > Web app**. Execute as *Me*, access *Anyone*.
4. Put the web app URL in `ENQUIRY_WEBHOOK_URL`. Keep this URL private.

**Email through Resend**

1. Create an API key at resend.com and set `RESEND_API_KEY`.
2. Set `ENQUIRY_TO_EMAIL` to the inbox that should receive enquiries.
3. Verify your domain in Resend and set `ENQUIRY_FROM_EMAIL`, for example `Akithya Website <enquiries@yourdomain.com>`.
   Without a verified domain, Resend only delivers to your own account's email address.

### Where enquiries arrive

| Where the site runs | Where you read responses |
| --- | --- |
| Local, nothing configured | `.data/enquiries.jsonl` |
| Live, Google Sheet set up | A new row in your sheet |
| Live, Resend set up | The `ENQUIRY_TO_EMAIL` inbox (check spam too) |
| Live, nothing configured | Nowhere. The visitor sees an error |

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
- **Backups:** Git holds the site and course data. Export the enquiry sheet or inbox regularly.
- **Monitoring:** `/api/health` is the health check. Turn on Render failure notifications, search logs for `Enquiry delivery failed`, and send a test enquiry monthly.
- **Updates:** run `npm outdated` and `npm audit` monthly.
- **Spam protection:** honeypot field, per-IP and overall rate limits (held in memory, reset on restart), server validation and origin check.

## 6. Confirm before launch

- [ ] Course overviews, curricula, tools, prerequisites and outcomes approved by the academic team (the catalogue does not contain them)
- [ ] Hero headline and page copy approved
- [ ] Contact details and enquiry owner confirmed
- [ ] Privacy notice and terms approved, retention period added, then `LEGAL_APPROVED=true`
- [ ] Test enquiry received on the live site

Not built, pending business decisions: Services page, learning paths, CMS/admin login, flagship comparison view, catalogue PDF download.
