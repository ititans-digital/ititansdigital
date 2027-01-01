# iTitans Digital website

Next.js 16 (App Router) and React 19, with a private dashboard at `/admin`.

```
npm install
npm run password   # makes the dashboard password and prints it once
npm run dev        # http://localhost:3000, dashboard at /admin
npm run build
npm start
```

## The dashboard

| Menu | What is in it |
| --- | --- |
| Overview | Shortcuts, visits, leads, calls, payments and SEO score, page views, to-do list, newest leads |
| Leads, Bookings | Every form, order and call from the website, with notes, status and a spreadsheet download |
| Forms | Every form, calculator and the Calendly calendar: emails to add or remove, fields, format and words |
| Payments | Connects the iTitans CRM, which takes the payment; every order with its payment status and payment link |
| Pages | Text of every page, sections to hide or move, industry and service pages, new pages from blocks, questions, words in forms |
| Blog | Every post, a page to write one (draft, on the website, or planned for a day), and a copy of all posts from a WordPress website |
| Stories and media | Client stories, testimonial videos, pictures |
| Design | Colors (checked for contrast), logos, icons, fonts, button shape, extra CSS; menu and footer |
| Business | Plans, prices, offer, booking hours, company details |
| SEO | Site check with scores, title and description of each page, many pages at once, links, redirects, sitemap and robots.txt, automatic titles, facts for Google, tracking codes |
| Settings | Open or close the website, email alerts, history with Undo, backup and restore, database, password |

On a screen at least 1240 pixels wide, a live preview shows beside the text of a page. Click a text in it to change it.
The preview isn't counted as a visit.

Every heading of a page has a level (H1 to H6, or plain text), a size and a position under its text. Another level keeps
the look. In the code, such a heading is `<Heading level={2} at="home.someText">`; run `npm run words` after adding one.

## Where data is kept

Everything goes through `lib/store.js`: to a MySQL database when one is connected, and to files when not.

**With a database (Hostinger):** connect it in the dashboard under Settings, Database. That copies all data, pictures and videos to it, and keeps the connection in `data/database.json` on this computer. On the hosting, set the environment variable `DATABASE_URL` (`mysql://user:password@127.0.0.1:3306/name`), or `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` and `DB_PORT`. `npm run pack` makes the file to upload, without data or passwords. The tables are `ititans_data`, `ititans_files` and `ititans_pieces`.

**Without a database:** everything the dashboard saves is in the `data` folder: `content.json` (changes to the website), `leads.json`,
`stats.json`, `audit.json`, `history.json`, `testimonials` (videos), `indexnow.json`, `payments.json`, `crm.json` (secret CRM key), `mail.json` (secret mailbox password), `outbox.json` (emails that wait to be sent), `google.json` (secret Google keys), `speed.json` (PageSpeed results), `blog.json` (blog posts), `admin.json` (password hash) and `media` (pictures).

- **Back this folder up.** It holds personal data and is left out of git.
- Set `DATA_DIR` to keep it somewhere else.
- Without a database, the host needs a disk that stays, and one running copy of the site.
- Put the site behind a proxy (nginx, Caddy or the host's own) that sets `X-Forwarded-For` and
  `X-Forwarded-Proto`. Sign-in limits and secure cookies use them.

## Where things are in the code

| To change | Open |
| --- | --- |
| Original text and settings, used until the dashboard saves a change | `lib/copy.js`, `lib/settings.js`, `lib/industries.js`, `lib/services.js`, `lib/faqs.js`, `lib/stories.js`, `lib/site.js`, `lib/navigation.js` |
| How saved changes are laid over the originals | `lib/content.js` |
| What may be saved | `lib/check.js` |
| Forms, bookings and orders on the server | `lib/actions.js` |
| Email alerts to the team, and the list of emails that wait | `lib/alerts.js`, `lib/mail.js`, `instrumentation.js` |
| Payments: the CRM, orders, and checks of open payments | `lib/crm.js`, `lib/payments.js`, `instrumentation.js` |
| Heading levels and sizes to choose from | `lib/headings.js`, `components/Heading.jsx` |
| Search Console and PageSpeed | `lib/google.js` |
| Blog: posts, what their HTML may contain, and the copy from WordPress | `lib/blog.js`, `lib/blog-html.js`, `lib/blog-import.js` |
| SEO checks and their points | `lib/seo/checks.js` |
| Colors and fonts to choose from | `lib/design.js`, `public/fonts` |
| Sections of each page | `lib/page-sections.js`, with the same ids as keys in the page files |
| Fields, format and emails of forms | `lib/forms.js`. Checked by `lib/form-check.js`, shown by `components/FormFields.jsx` |
| Changeable words in forms | `lib/wording`. After changing such text in the code, run `npm run words` |
| Website styles | `app/globals.css` |
| Dashboard styles | `app/admin/admin.css` |
| Dashboard menu | `lib/admin-nav.js` |
| Groups of fields in the forms | `lib/editor-groups.js`. After adding page text in the code, run `npm run words` |

## Before going live

- Copy the posts from WordPress one last time (Blog, Bring from WordPress) before the domain points here. The old website can’t be read after that.
- The team gets an email for every form. Without a mailbox, the mail program of the server sends it (`/usr/sbin/sendmail`,
  or the path in `SENDMAIL_PATH`). A mailbox is more reliable: connect it in the dashboard under Settings, Email alerts.
  Visitors get no emails or texts yet. Add that to `lib/alerts.js`.
- Paste the iTitans CRM key (`itw_…`) in the dashboard under Payments, or set `ITITANS_API_KEY` on the server.
  Tell iTitans the website's domain: payments only work there, over https. There is no test mode: agree a time with
  iTitans, pay a small real order and ask for a refund. Only the first payment is taken, not the monthly ones.
- `checkWebsite` in `lib/actions.js` returns a sample score.
- Turn off the preview note in the dashboard: Pages, All pages, Preview note at the top.
