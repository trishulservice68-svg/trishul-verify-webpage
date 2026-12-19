# Trishul Verify — Website

Marketing and lead-generation website for **Trishul Verify**, a background
verification (BGV) and employee screening company based in Kandivali East,
Mumbai, Maharashtra, India.

> **Trust Begins with Verification.**

The site presents 13 verification services, 10 industry segments, a six-stage
verification process and a consultation enquiry form that delivers leads by
email. Every claim on the site is factual and carefully scoped — there are no
fabricated clients, testimonials, statistics, certifications, guaranteed
turnaround times or fake login portals.

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI primitives | Custom components with Radix Slot / Radix Accordion, `class-variance-authority`, `tailwind-merge` |
| Animation | Motion (`motion/react`) with reduced-motion support |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Email | Nodemailer over SMTP (any provider) |
| Fonts | Inter (body) + Manrope (display) via `next/font` |

## Getting started

### Prerequisites

- Node.js 20.9 or newer (developed on Node 24)
- npm 10 or newer

### Local setup

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env.local

# 3. Fill in SMTP credentials in .env.local (see below)

# 4. Start the development server
npm run dev
```

Open <http://localhost:3000>.

> The contact form will show a clear error message if SMTP credentials are not
> configured. Success is only shown after the email provider confirms the
> message was accepted.

### Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript checks (`tsc --noEmit`) |

---

## Environment variables

Copy `.env.example` to `.env.local` and complete the values. `.env.local` is
never committed.

| Variable | Required | Description |
|----------|----------|-------------|
| `SMTP_HOST` | Yes | SMTP server hostname, e.g. `smtp.resend.com` |
| `SMTP_PORT` | Yes | `587` (STARTTLS, recommended) or `465` (TLS) |
| `SMTP_SECURE` | No | `"true"` only for port 465; default `"false"` |
| `SMTP_USER` | Yes | SMTP username (provider-specific) |
| `SMTP_PASS` | Yes | SMTP password, API key or app password |
| `SMTP_FROM` | No | Verified sender in the "From" header (default `website@trishulverify.com`) |
| `CONTACT_TO_EMAIL` | No | Notification recipient (default `contact@trishulverify.com`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | WhatsApp-enabled number in international format without `+` or spaces (e.g. `919354661288`). **The WhatsApp CTA is hidden unless this is set.** |

### SMTP provider examples

**Resend (recommended for Vercel)**

1. Verify the domain `trishulverify.com` in Resend (add the DKIM/SPF records
   it provides to GoDaddy DNS).
2. Create an API key.
3. Configure:
   ```env
   SMTP_HOST=smtp.resend.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=resend
   SMTP_PASS=re_xxxxxxxxxxxxxxxx
   SMTP_FROM=website@trishulverify.com
   CONTACT_TO_EMAIL=contact@trishulverify.com
   ```

**Google Workspace / Zoho Mail**

Use the mailbox address as `SMTP_USER` and an app password (not the regular
account password). Google Workspace requires 2-Step Verification before an app
password can be generated.

- Google Workspace: `smtp.gmail.com`, port `465`, `SMTP_SECURE=true`
- Zoho Mail (India): `smtp.zoho.in`, port `465`, `SMTP_SECURE=true`

Ensure the `From` address is a real, verified mailbox on the provider to avoid
deliverability issues.

---

## Contact form behaviour

- **Fields:** Full Name, Company Name, Designation, Work Email, Contact Number,
  Service Required, Expected Monthly Verification Volume (optional), Message and
  a consent checkbox.
- **Validation:** shared Zod schema (`src/lib/contact-schema.ts`) used on both
  client and server.
- **Spam protection:** hidden honeypot field plus an in-memory rate limit
  (5 submissions per IP per 10 minutes).
- **Email delivery:** `src/app/api/contact/route.ts` sends the enquiry to
  `CONTACT_TO_EMAIL` (default `contact@trishulverify.com`) with the enquirer's
  work email as `Reply-To`. HTML output is escaped.
- **Honest success and failure states:** the success panel is shown only after
  the SMTP provider accepts the message. On failure, the user sees an error
  with a `mailto:contact@trishulverify.com` fallback.
- **No sensitive documents:** the form explicitly warns users not to submit
  identity documents or candidate personal data and collects none.
- **Post-visit consultation prompt:** `src/components/consultation-modal.tsx`
  opens the same consultation form in an accessible dialog once per browser
  session after **35 seconds of active time on the site** (the timer pauses
  while the browser tab is hidden). It is suppressed on `/contact` and legal
  pages, and a floating "Request a Consultation" launcher appears after the
  visitor scrolls. Dismissal is remembered in `sessionStorage`.

> Note: the in-memory rate limiter is per server instance. On serverless
> platforms it slows casual abuse but is not a distributed rate limiter; if
> traffic grows, move rate limiting to Vercel Firewall or a shared store
> (e.g. Upstash Redis).

---

## Project structure

```
docs/
  project-brief.md          Original project brief
  benchmark-findings.md     Brief competitor review notes
public/
src/
  app/
    layout.tsx              Fonts, metadata, JSON-LD, header/footer shell
    page.tsx                Homepage
    about/page.tsx          About Us
    services/page.tsx       Services overview
    services/[slug]/page.tsx Service detail pages (13, statically generated)
    technology/page.tsx     AI & Technology (workflow, capabilities, responsible AI)
    industries/page.tsx     Industries we serve (10 sectors)
    how-it-works/page.tsx   Six-stage process
    contact/page.tsx        Contact details, form, Google Map
    compliance/page.tsx     Privacy & compliance commitments
    privacy-policy/page.tsx Draft Privacy Policy (pending legal review)
    terms/page.tsx          Draft Terms & Conditions (pending legal review)
    not-found.tsx           404 page
    sitemap.ts              /sitemap.xml
    robots.ts               /robots.txt
    icon.svg                Favicon (shield + trident mark)
    globals.css             Tailwind v4 theme, tokens, base styles
    api/contact/route.ts    Contact form email handler
  components/               Header, footer, hero, dashboard preview, form,
                            technology showcase, consultation modal, UI
  lib/
    site.ts                 Brand, contact details, address, navigation
    services.ts             All 13 services (content + SEO fields)
    content.ts              Industries, process, differentiators, FAQs
    contact-schema.ts       Zod form schema and option lists
```

### Editing content

- **Contact details, phone numbers, address:** `src/lib/site.ts`
- **Services (titles, copy, process steps, limitations, SEO):**
  `src/lib/services.ts` — adding an object automatically creates a static detail
  page, dropdown entry, footer link and sitemap entry.
- **Industries, process stages, differentiators, FAQs:**
  `src/lib/content.ts`

---

## SEO and accessibility

- Per-page metadata, canonical URLs, Open Graph and Twitter cards.
- `ProfessionalService` and `WebSite` JSON-LD in the root layout; `Service`
  JSON-LD on each service detail page.
- `sitemap.xml` and `robots.txt` generated at build time (the `/api/` path is
  disallowed).
- Semantic landmarks, skip link, labelled form fields with error messaging,
  visible focus styles and reduced-motion support.
- All sample dashboard content is labelled **Illustrative** and uses fictional
  sample data only.

---

## Deploying to Vercel

### 1. Push the code to Git

Create a repository (GitHub, GitLab or Bitbucket) and push the project.

### 2. Import the project in Vercel

1. Sign in at <https://vercel.com> and choose **Add New → Project**.
2. Import the repository.
3. Vercel detects Next.js automatically — keep the default build settings
   (Build command `npm run build`, output handled by Next.js).
4. Expand **Environment Variables** and add every variable from `.env.example`:

   | Key | Value |
   |-----|-------|
   | `SMTP_HOST` | e.g. `smtp.resend.com` |
   | `SMTP_PORT` | `587` |
   | `SMTP_SECURE` | `false` |
   | `SMTP_USER` | SMTP username |
   | `SMTP_PASS` | SMTP password / API key |
   | `SMTP_FROM` | e.g. `website@trishulverify.com` |
   | `CONTACT_TO_EMAIL` | `contact@trishulverify.com` |
   | `NEXT_PUBLIC_WHATSAPP_NUMBER` | *(optional)* confirmed WhatsApp number |

5. Click **Deploy**.

### 3. Test the contact form after deploy

Submit a test enquiry on `/contact` and confirm:
- the success panel appears,
- the email arrives at `contact@trishulverify.com`,
- replying to it addresses the enquirer's work email.

If the form shows an error, open **Vercel → Project → Logs** and check the
SMTP credentials and sender verification.

---

## Connecting the custom domain (`trishulverify.com`) via GoDaddy DNS

You need access to both the GoDaddy account that owns `trishulverify.com` and
the Vercel project.

### Step 1 — Add the domain in Vercel

1. Open the project in Vercel → **Settings → Domains**.
2. Add `trishulverify.com`.
3. Add `www.trishulverify.com` as well and choose which one should be the
   primary (recommended: redirect `www` → apex, or apex → `www`; pick one).
4. Vercel will show the DNS records it expects. The standard values are:

   | Type | Name (Host) | Value | TTL |
   |------|-------------|-------|-----|
   | A | `@` | `76.76.21.21` | GoDaddy default |
   | CNAME | `www` | `cname.vercel-dns.com` | GoDaddy default |

   **Always use the exact values shown in your Vercel Domains panel** in case
   Vercel has updated them for your project or region.

### Step 2 — Configure DNS in GoDaddy

1. Sign in to GoDaddy → **My Products → Domains → trishulverify.com → DNS**.
2. Remove any conflicting existing records:
   - A records for `@` pointing to GoDaddy parking or another host.
   - A CNAME record for `www` pointing elsewhere.
   - The default "WebsiteBuilder" or "Parked" records if present.
   *(Leave MX and TXT records in place if you use email on this domain.)*
3. Add the records from Step 1:
   - **Type A**, Name `@`, Value `76.76.21.21` (or the value Vercel shows), TTL default.
   - **Type CNAME**, Name `www`, Value `cname.vercel-dns.com` (or the value Vercel shows), TTL default.
4. Save the changes.

### Step 3 — Verify

1. Return to **Vercel → Settings → Domains** and wait for both domains to show
   **Valid Configuration** (DNS changes can take from a few minutes up to
   48 hours, though usually much faster).
2. Set the preferred primary domain and redirect direction.
3. Vercel automatically provisions and renews the SSL certificate once DNS is
   verified.
4. Confirm all of these load over HTTPS:
   - `https://trishulverify.com`
   - `https://www.trishulverify.com`
   - `https://trishulverify.com/sitemap.xml`
   - `https://trishulverify.com/robots.txt`

### Step 4 — Email DNS (if email runs on this domain)

If `contact@trishulverify.com` is hosted on Google Workspace, Zoho or another
provider, keep its MX, SPF, DKIM and DMARC records intact. If you send via
Resend, add the DKIM/SPF records Resend provides so mail from
`website@trishulverify.com` is authenticated.

The production URL (`https://trishulverify.com`) is already configured in
`src/lib/site.ts` and the metadata, sitemap and structured data — no code
change is needed when the domain goes live.

---

## Notes before going live

- **Legal review:** `src/app/privacy-policy/page.tsx` and
  `src/app/terms/page.tsx` are drafts with bracketed placeholders (legal entity
  name, jurisdiction, grievance officer, retention periods). Have them reviewed
  by a qualified legal professional and replace the placeholders before launch.
- **Compliance claims:** do not add ISO, SOC 2 or DPDP compliance claims unless
  they are independently established and authorised.
- **WhatsApp:** only set `NEXT_PUBLIC_WHATSAPP_NUMBER` once a number is
  confirmed to be WhatsApp-enabled.
