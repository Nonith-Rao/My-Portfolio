# Portfolio visit analytics

The browser sends a small page-view event to `/api/visit` on this portfolio.
That Vercel function inserts a row into the existing private Supabase
`website_visits` table with the server-assigned `site = 'portfolio'`.
It never returns stored rows. No keys belong in HTML, JavaScript, or Git.

## 1. Update Supabase before publishing

Open your existing Regression Test project → SQL Editor → New query.
Paste the **whole contents** of `supabase/website_visits_site.sql`, then Run.
`Success. No rows returned` is expected. The migration keeps existing rows;
older SvgForge inserts default to `site = 'svgforge'`.

## 2. Set the portfolio project's server variables

In Vercel, open the project serving
`my-portfolio-xi-virid-42.vercel.app`, then Settings → Environment Variables.
For **Production**, add:

| Key | Type | Value |
| --- | --- | --- |
| `SUPABASE_URL` | Config | `https://hloyxrkwegljznnaiyqs.supabase.co` |
| `SUPABASE_SECRET_KEY` | Secret | A Supabase secret key starting `sb_secret_` from the same project |

You can create a separate secret key named `portfolio-visits` in Supabase
Settings → API Keys → Secret keys. This makes rotation independent from
SvgForge, but the key still has elevated database access. Keep it server-side.
Do not prefix it with `NEXT_PUBLIC_` or `VITE_`, and do not commit its value.
Do not use an anon/publishable key for this private table.
Vercel's “Enable access to System Environment Variables” should be enabled;
the handler deliberately skips writes unless `VERCEL_ENV` is `production`.

This is a Vercel function. You do not need a new Supabase Edge Function or
changes to the PDF report uploader.

## 3. Publish the changed files

The local Git remote is `Nonith-Rao/My-Portfolio`, branch `main`.
If the Vercel project's Settings → Git confirms that same repository,
commit and push these files from Terminal:

```sh
cd /Users/nonithrao/Documents/PORTFOLIO/Website
node --test tests/visit.test.mjs
git add index.html ux-portfolio.html privacy.html visits.js api/visit.mjs tests/visit.test.mjs supabase/website_visits_site.sql ANALYTICS.md .vercelignore
git commit -m "Add portfolio visit analytics"
git push origin main
```

Wait for the new Production deployment to be Ready. Do not merely redeploy an
old commit; the new files must be included. The command lists only analytics
files so unrelated changes such as `.DS_Store` are not included.

If this project is deployed manually instead of through Git, use your existing
Vercel CLI workflow from this directory and select the existing portfolio
project. Do not accidentally create a different project. No build command or
new npm dependency is required for these static pages and the `.mjs` function.
Ensure the deployment includes the root `api/` folder. Choose a currently
supported Node.js runtime (22.x or newer) in the Vercel project settings.

## 4. Test and view visits

Open the Production site in an ordinary visible browser tab:

https://my-portfolio-xi-virid-42.vercel.app/?ref=portfolio-test-001

Wait at least two seconds. In Supabase → Table Editor → `website_visits`,
filter `site` equals `portfolio`, sort `visited_at` descending, and find
`application_ref = portfolio-test-001`. Location may be null.
Alternatively run this read-only query in the SQL Editor:

```sql
select visited_at at time zone 'Asia/Kolkata' as time_ist,
       site, page_path, application_ref, city, region, country
from public.website_visits
where site = 'portfolio'
order by visited_at desc
limit 30;
```

A successful browser POST to `/api/visit` returns **204** with an empty body.
Opening `/api/visit` directly sends GET and correctly returns 405.
If no row appears:

- 503: missing/invalid server configuration, including an incorrect key type.
- 502: Supabase insert failed; check that the migration ran and that URL/key
  belong to the same project. Function logs include an upstream status only.
- 403: request hostname/origin mismatch; this version allows only the stated
  Production hostname. Update both the API and browser allowlists for a new domain.
- 429: per-instance request limit reached; wait a minute.
- 204 with no row: preview/dev deployment, kill switch, DNT/GPC or known bot.
  In the browser, privacy signals can also prevent any request entirely.

Avoid posting your secret or raw server logs into public issues. The handler
never returns upstream error bodies or the key.

## Application links

Use a different code per application, for example:

https://my-portfolio-xi-virid-42.vercel.app/?ref=job-001

Codes accept 1–64 letters, digits, underscores or hyphens. Keep the mapping to
companies privately. Do not put personal information in the code. References
apply to the current page URL only; they are not saved across navigation.
`/companyname` routes are not implemented. UX deep links still work, for example:

https://my-portfolio-xi-virid-42.vercel.app/ux-portfolio.html?ref=job-001#web

## What the numbers mean

This counts page views, including loading-screen time, after a tab has been
visible for two seconds. Reloads can produce extra rows. UX panel switches
inside the same page do not create new page views. No visitor ID is assigned.
A link opening does not prove a named recruiter read a résumé: automated
scanners may still appear and privacy tools can suppress real visits.
Location is a network estimate, not a reliable 1 km location or GPS reading.

## Privacy and access boundaries

- Stored: event UUID, timestamp, site label, allowlisted path, optional ref,
  approximate city, region, country. No IP, user agent, full URL or coordinates
  are inserted in `website_visits`.
- Tracker uses no cookies/localStorage and honors DNT/GPC. Existing Google Fonts
  and Figma embeds are separate services, disclosed on `privacy.html`.
- Supabase RLS and table grants block direct public/anon/authenticated access.
  The backend secret is elevated and must stay in Vercel's server environment.
- `/api/visit` is public and accepts only bounded inserts. It has no read,
  update or delete operation. Origin checks are not authentication: custom
  clients can fake requests, so the counts are not tamper-proof.
- Best-effort limits are 20 requests per IP per minute and 300 per function
  instance per minute. Salted IP hashes stay only in process memory and reset
  each minute. Instances scale/reset; these are not global quotas. For stronger
  abuse protection, configure Vercel Firewall rate limiting for `/api/visit`.
- Records remain until the operator deletes them; no retention job or visit
  notification delivery has been configured. Providers may separately process
  request/IP information in their own logs.

To stop collection, set `PORTFOLIO_VISITS=off` in Production and redeploy.
Local tests use a fake key and a mocked database; a real production test row
is still required after configuration and publishing.

References: [Vercel Node runtime](https://vercel.com/docs/functions/runtimes/node-js),
[Vercel deployment exclusions](https://vercel.com/docs/deployments/vercel-ignore),
[Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys).
