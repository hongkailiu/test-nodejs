# home-astro

hliu.ca rebuild — static Astro site (apple.com-inspired, bilingual en/zh). Successor to `home-ng/` (Angular, kept for reference and untouched).

## Develop

```bash
npm install
npm run dev       # local server
npm run build     # static output in docs/
make smoke        # build + verification sweep (asset hashes, no-plaintext email, locales)
```

## Deploy (manual, same flow as home-ng)

```bash
make build        # npm install + astro build, stamps build-version/build-at meta
make pre-release  # clones hongkailiu.github.io, copies docs/, commits (does NOT push)
make release      # git push the pages repo
```

`version.json` is stamped at build time from test-nodejs (`git describe --tags --always --dirty` + UTC) and copied into place at release.

## Notes

- Email address is never in plaintext: `gmail.png` image + JS-assembled mailto.
- Asset paths under `/assets/` are frozen (external deep links) — keep byte-identical.
- Design doc / plan: `/Users/hongkliu/repo/hongkailiu/notes/ideas/2026-12-30-hliu-ca-redesign-{design,plan}.md`
