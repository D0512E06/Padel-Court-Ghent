# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need or the requirement behind
it, and what you want the numbers to tell you.

**Example:** Do we measure how the site is used, and with which tool? The library wants to know how
many people who open an event's page go on to reserve a seat (requirement R1).

</td></tr></table>

 - **The question:** Should we use analytics on Padel Court Ghent, and which tool should we choose?
- **The need or requirement behind it:** We want to understand how visitors use our website and whether they visit the court booking pages.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. One of them is the simplest thing, which is the first row here. The other usual options
for analytics are Vercel Web Analytics, which the starter can switch on, and Matomo, only if someone
already hosts it for you. Add a row for each further option.

**Example:** No analytics: it costs nothing and collects nothing, but we cannot see whether anyone
opens an event's page.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | No visitor data or insights into website usage. | Free |
| Vercel Web Analytics | Information about page views, visitors and popular pages. | Free within the Hobby plan limits |

## The decision

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** We added NEXT_PUBLIC_ANALYTICS=vercel to the .env.production file and enabled Analytics in the Vercel dashboard.
- - **How we checked that it does what we expected:** On 14 December 2026, we tested Vercel Web Analytics on the live website using Chrome DevTools. Both script.js and view returned status 200. We completed a test court booking and received the Booking saved confirmation. During the booking process, four view requests returned status 200. Our Vercel project administrator confirmed that the page views appeared in the Analytics dashboard. The test was successful.
- **Who took part in the decision:** Lars Schroyens and the Vercel project administrator.

## Why

- **Why we chose it:** Our website is already hosted on Vercel, and the starter already includes the analytics code. The Hobby plan includes free page view tracking within its usage limits.
- **What this evidence cannot tell us:** Page views alone cannot tell us how many visitors successfully complete a court reservation.

## Consequences

- **Its cost in money and in time:** No additional cost within the Hobby plan limits. The setup requires little maintenance.
- **Who maintains it:** The Vercel project administrator.
- **What we give up:** The free plan does not support custom events, so we cannot directly track completed bookings as separate events.
- **How we could leave the tool later:** Remove NEXT_PUBLIC_ANALYTICS from .env.production, disable Analytics in Vercel and redeploy the website.
- **The data it collects about our users, and whether it needs a cookie banner:** Vercel collects page views, device types, browser information and approximate locations. It does not use analytics cookies. A cookie banner is therefore not needed solely for this tool's cookie usage, but applicable privacy requirements must still be respected.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics Quickstart | https://vercel.com/docs/analytics/quickstart | 14 December 2026 |
| Vercel Analytics Pricing | https://vercel.com/docs/analytics/limits-and-pricing | 14 December 2026 |
| Vercel Analytics Privacy | https://vercel.com/docs/analytics/privacy-policy | 14 December 2026 |

## Review when

We will review this decision when we need to track completed court reservations or when we reach the limits of the free plan.
