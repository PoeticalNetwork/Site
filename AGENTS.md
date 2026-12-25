# Pœtical Network

The landing page for Pœtical Network: a Node.js project using Next.js (App Router), React and TypeScript. Always keep the œ in the name.

The repository is `PoeticalNetwork/One` on GitHub.

## Commands

Needs Node.js 20.9 or later. Use npm.

- `npm install`: install dependencies
- `npm run dev`: run the site at http://localhost:3000
- `npm run build`: production build
- `npm run typecheck`: check types

Before you call a change done, run the build and the type check, and look at the page at phone and desktop widths. There are no automated tests or linter.

Next.js changes often. Read the docs for the installed version in `node_modules/next/dist/docs/` before using an API you are unsure of.

## Where things are

- `app/content.ts`: all the text. Change wording here, not in the components.
- `app/page.tsx`: the page.
- `app/layout.tsx`: page title and link preview details.
- `app/globals.css`: all the styling.
- `README.md`: deploy steps for Vercel and Cloudflare.

Each line of text is marked `SLIDE`, `OWNER` or `GUESS`. Do not present a `GUESS` as fact. When rānā confirms one, change its mark to `OWNER`.

## Style

The look follows an online essay in the manner of Paul Graham's site: one 435px column of Times, indented from the left edge of a white page, with a 1.4 line height and one line of text size between paragraphs, a near-black title, dark gray underlined links, neutral colors only, nothing else. Serif type only, never sans-serif. System fonts only. Do not add images, web fonts, animation, cards, navigation or a UI library unless rānā asks. Write short, plain, declarative sentences.

## Decisions by rānā

- The page names rānā as founder and links to LinkedIn. The Connect link goes to `connect@poetical.network`.
- Do not name members, employers, customers or related companies on the page, in code, in commit messages or anywhere else in this repository. Ask rānā first.
- `poetical.one` is the main address. `poetical.network`, `poeticalnetwork.com` and `poeticalnetwork.org` redirect to it for now.
- `poetical.network` also carries email. Never remove its mail records when changing DNS.
- Later, the discussion forum will be separated from the publishing site at `poetical.one`. Its address is not chosen, so keep the redirects temporary (307).
- The site should grow into something like the c2 wiki (wiki.c2.com). Invited members edit, and anyone can read once the first good pages exist. Do not build it until rānā asks.

## Keep the wiki possible

- Keep the landing page at `/` and leave `/wiki` unused.
- Do not set `output: "export"` in the Next.js config. It rules out features the wiki is likely to need, such as cookies and Server Actions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
