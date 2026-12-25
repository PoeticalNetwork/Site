# Pœtical Network

A one-page Next.js site. The page is static and sends no custom JavaScript, images or web fonts.

- `app/content.ts`: all the text. Each line is marked `SLIDE`, `OWNER` or `GUESS`.
- `app/globals.css`: the look.

## Run it

Needs Node.js 20.9 or later.

```
npm install
npm run dev
```

Open http://localhost:3000. To check a production build, run `npm run build` and then `npm start`.

## Before it goes live

In `app/content.ts`, confirm or replace the one line still marked `GUESS`.

## Domains

`poetical.one` is the main address. For now, the others all redirect to it:

- `poetical.network`
- `poeticalnetwork.com`
- `poeticalnetwork.org`

The discussion forum will later be separated from the publishing site at `poetical.one`. So make these redirects temporary (307), not permanent (308). Browsers remember permanent redirects, which would get in the way if one of these domains is used for the forum.

Vercel recommends a `www` address as the main one. Using `poetical.one` without `www` also works.

**`poetical.network` also carries email.** Redirecting its website does not affect mail. But if you move its DNS to Cloudflare, bring every email record with it, or mail to `ranasoca@poetical.network` can stop arriving. The steps below cover this.

## 1. Deploy to Vercel

1. Push this folder to https://github.com/PoeticalNetwork/One. Vercel's free Hobby plan cannot deploy a private repository owned by a GitHub organization. Use Vercel Pro, or make the repository public.
2. In Vercel, choose Add New, then Project, and import the repository. Vercel detects Next.js, so the default settings work.
3. In the project, open Settings, then Domains. Add `poetical.one`, the three other domains, and the `www` version of all four.
4. Edit every domain except `poetical.one`. Set **Redirect to** to `poetical.one`, with status 307 (temporary).
5. Keep this page open. It shows the DNS records each domain needs. Use those records, not Vercel's nameservers.

## 2. Move DNS to Cloudflare

Skip any domain that is already on Cloudflare. Do `poetical.network` last, because it carries your email.

1. Where the DNS is managed now, save a copy of all the records.
2. In Cloudflare, onboard the domain. It scans for existing records but can miss some, so compare the result with your copy.
3. For `poetical.network`, check that the MX records and the TXT and CNAME records for SPF, DKIM and DMARC all match your copy. Add any that are missing.
4. Set any hostname used for mail to **DNS only** (grey cloud). Turn off CNAME flattening for DKIM and autodiscover CNAME records.
5. If DNSSEC is on, turn it off at the registrar first. Otherwise the domain can become unreachable.
6. At the registrar, change the nameservers to the two Cloudflare gives you.
7. When Cloudflare lists `poetical.network` as active, send a test email to `ranasoca@poetical.network` from another account, and send one back.

## 3. Point the domains at Vercel

1. In Cloudflare, add the records Vercel shows for each domain, set to **DNS only**.
2. Replace only old A, AAAA or CNAME records for the domain itself and for `www`. Leave MX and TXT records alone.
3. Wait until Vercel lists every domain as valid, then check that `https://poetical.one` opens and the others redirect to it.
4. Send another test email to `ranasoca@poetical.network`.

You can stop here. Vercel has its own CDN and recommends using Cloudflare for DNS only.

## 4. Optional: use Cloudflare as the CDN too

1. In Cloudflare, set SSL/TLS to **Full (strict)**. **Flexible** causes a redirect loop.
2. Switch only the website records, the domain itself and `www`, to **Proxied** (orange cloud). Keep mail hostnames on **DNS only**.
3. Do not redirect or cache `/.well-known/acme-challenge/*`, and do not cache `/.well-known/vercel/*`. Vercel needs these for certificates and checks.
4. Leave HTML caching off at first. If you turn it on, purge the Cloudflare cache after every deployment or rollback, because Vercel cannot clear it.

## Sources

- [Vercel: add a domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
- [Vercel: redirect a domain](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)
- [Vercel: Cloudflare with Vercel](https://vercel.com/kb/guide/cloudflare-with-vercel)
- [Vercel: reverse proxies](https://vercel.com/docs/security/reverse-proxy)
- [Cloudflare: onboard a domain](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/)
- [Cloudflare: email problems](https://developers.cloudflare.com/dns/troubleshooting/email-issues/)
