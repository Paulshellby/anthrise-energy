# Public site security and crawler access

The public ANTHRISE website is hosted on GitHub Pages. Its published pages, images, catalogues and HTML specifications are intentionally public. No customer database, account session, order system or backend inquiry API should be placed in this repository. Do not attempt to make public product content private with robots.txt, right-click blocks, copy restrictions, fingerprinting or blanket challenges.

## Browser-side hardening
The release helper `scripts/apply-security-meta.py` writes an early Content Security Policy meta element in each public HTML document. It permits first-party script resources and exact SHA-256 hashes for existing inline executable scripts; styles remain inline-compatible. Arbitrary injected inline scripts, external scripts and outbound script connections are disallowed. It also disallows plugin/object content, restricts base URLs and form destinations, and adds strict-origin-when-cross-origin referrer metadata when not already specified. The existing BESS page's policy is preserved.

This is **not** a server response header, WAF, request rate limiter, or DDoS protection. Browser CSP does not prevent server load or copying of public content, and the meta mechanism cannot enforce frame-ancestors or HSTS. Same-origin scripts remain trusted, so repository integrity is essential. No secret or account data should ever be bundled into the frontend.

### Mandatory final build step

After all HTML content/i18n/Insights changes and before publishing, run:

```sh
python scripts/apply-security-meta.py
python scripts/apply-security-meta.py --check
python scripts/test-security-meta.py
```

The release helper recalculates hashes after inline code changes. Always run after other generators, before committing/publishing. Do not add unsafe-inline to script-src to work around stale hashes. Do not add unreviewed external script hosts: the generator fails if an external executable script is present. If adding a new API, image host, CDN or widget, review the dependency and update the policy deliberately, then retest.

Browser smoke/functional test (Playwright and compatible Chromium available):

```sh
node scripts/test-security-browser.cjs "$PWD" /path/to/chrome-headless-shell
```

Use the full checkout for complete media coverage. The test routes public site requests locally without sending external messages. It tests current home, Quick Help, all 30 language codes, regional contact draft links, About map, Insights and peak-shaving controls, product gallery, mobile layout, selection tools and BESS. It checks actual CSP violations and separately tests two intentional blocked script injection controls. No cookies, analytics or live inquiry data are required.

Static QA: strip only the generated meta elements and compare all existing markup with the release base; canonical/hreflang, JSON-LD, sitemap and robots.txt must stay unchanged. For indexing, validate public status 200, no noindex/robots regression, sitemap fetch, actual language routes and rendering without bot-specific content.

## Crawlers and bot mitigation
Keep search and user-directed crawlers accessible, including Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot and Amzn-SearchBot. Existing robots.txt training exclusions are a voluntary instruction, not a security barrier. Preserve the current policy unless the business owner elects to change trade-offs. In particular, Google-Extended does not affect Google Search inclusion or ranking, but also governs certain Gemini grounding outside Search, so this setting deserves a distinct discussion if broad GEO matters.

GitHub Pages handles HTTPS and platform-level availability controls, but static repository changes cannot enforce custom request-level WAF rules, bot challenges, source-IP rate limits or arbitrary HTTP response security headers. If abuse is observed, separately consider a CDN/WAF in front of the site, with HTTPS, monitored narrowly scoped rules, and verified known-good bots excluded from challenges. Free Cloudflare Bot Fight Mode cannot be selectively skipped; do not enable blanket bot/AI blocking on an SEO/GEO-led site. Review actual traffic and false positives before escalating enforcement. DNS/provider/account access, paid services and migration require separate owner approval.

References:
- GitHub Pages HTTPS: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
- GitHub Pages custom domains: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Cloudflare WAF interoperability: https://developers.cloudflare.com/waf/feature-interoperability/
- Verified crawler rules: https://developers.cloudflare.com/waf/custom-rules/use-cases/allow-traffic-from-verified-bots/
- OpenAI crawler controls: https://developers.openai.com/api/docs/bots
- Anthropic crawler controls: https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Google-Extended: https://developers.google.com/crawling/docs/google-extended
- Amazon web search crawlers: https://developer.amazon.com/docs/amazonbot/amazonbot
