## 1.27.0 (2026-12-30)

* ci: a release tool that runs on our Node ([e94502b](https://github.com/powerhouse-inc/renown/commit/e94502b))
* fix(deps): Next.js 16.4.6 and sharp 0.35 ([c3e5f75](https://github.com/powerhouse-inc/renown/commit/c3e5f75))
* feat(api): the profile carries the name and picture renown.id shows ([ae66317](https://github.com/powerhouse-inc/renown/commit/ae66317))

## 1.26.0 (2026-11-12)

* feat(orgs): follow verified-domain website links and list organisations in the sitemap ([89d08d5](https://github.com/powerhouse-inc/renown/commit/89d08d5))

## <small>1.25.1 (2026-10-14)</small>

* fix(orgs): manage polish: domain refusal reasons, confirm focus, rotated secret in its row, webhook  ([b2fc108](https://github.com/powerhouse-inc/renown/commit/b2fc108))
* fix(orgs): never cache a failed membership read as none; start the app page's reads together (Minors ([4e257ae](https://github.com/powerhouse-inc/renown/commit/4e257ae))
* fix(orgs): notification links and copy match the backend; the inbox reports failures and marks all u ([3ab5596](https://github.com/powerhouse-inc/renown/commit/3ab5596))
* fix(verify): a recorded attestation for a non-publisher is a warning, not Genuine ([6f39480](https://github.com/powerhouse-inc/renown/commit/6f39480))
* test(orgs): deflake the /me invite test by moving to /me client-side after sign-in (Minor 16) ([77c3f25](https://github.com/powerhouse-inc/renown/commit/77c3f25))
* ci(e2e): run the org SDL conformance spec in CI (Minor 7) ([c0f246d](https://github.com/powerhouse-inc/renown/commit/c0f246d))

## 1.25.0 (2026-10-13)

* fix(me): force a fresh Renown bearer when withBearer retries after a 401 ([4d23e78](https://github.com/powerhouse-inc/renown/commit/4d23e78))
* fix(orgs): 503 on any directory read outage, reuse OrgVerification in cards ([2e78e19](https://github.com/powerhouse-inc/renown/commit/2e78e19))
* fix(orgs): confirm high-impact proposal actions and suspend-all in a dialog ([8d2a742](https://github.com/powerhouse-inc/renown/commit/8d2a742)), closes [hi#impact](https://github.com/hi/issues/impact)
* fix(orgs): count only public members, never cache a degraded org page, shorter did.json cache ([b1be52d](https://github.com/powerhouse-inc/renown/commit/b1be52d))
* fix(orgs): lost answers outside the manage pages, /me anchors, bearer refresh on reads ([17c2848](https://github.com/powerhouse-inc/renown/commit/17c2848)), closes [me#organisations](https://github.com/me/issues/organisations) [me#app-transfers](https://github.com/me/issues/app-transfers)
* fix(orgs): pin account-surface risks with tests, retry the unread count until the bearer exists, enc ([77ae248](https://github.com/powerhouse-inc/renown/commit/77ae248))
* fix(orgs): proposal expiry boundary, recovery stage, SDL conformance test ([855e8cd](https://github.com/powerhouse-inc/renown/commit/855e8cd))
* fix(orgs): re-read the organisation on refusals, classify read-only refusals, hold link creation for ([e3d774b](https://github.com/powerhouse-inc/renown/commit/e3d774b))
* fix(orgs): recheck app proposals and bring requests, guard bring links ([4f603b9](https://github.com/powerhouse-inc/renown/commit/4f603b9))
* fix(orgs): refetch /apps on org change, affiliation note and strict contact emails on app pages ([dbb0cad](https://github.com/powerhouse-inc/renown/commit/dbb0cad))
* fix(orgs): report dialog as a native modal, OIDC disable confirmation, per-row webhook labels ([57717dd](https://github.com/powerhouse-inc/renown/commit/57717dd))
* fix(orgs): scrub encoded invite paths, keep a pending arrival event across the address-bar change ([61c5ebd](https://github.com/powerhouse-inc/renown/commit/61c5ebd))
* fix(orgs): scrub invite tokens from analytics, record joins on arrival, settle lost creates before r ([4bebb36](https://github.com/powerhouse-inc/renown/commit/4bebb36))
* fix(orgs): send the trusted-read and visitor-IP headers with the invite preview read ([a2974ce](https://github.com/powerhouse-inc/renown/commit/a2974ce))
* fix(orgs): trust only proxy-set visitor IP sources; validate org documents against the SDL ([59d48f0](https://github.com/powerhouse-inc/renown/commit/59d48f0))
* fix(orgs): trust x-vercel-forwarded-for only with RENOWN_TRUST_VERCEL_HEADERS=1 ([224b845](https://github.com/powerhouse-inc/renown/commit/224b845))
* fix(orgs): withBearer 401 retry, write body limit, unconfirmed unparsable answers ([92bffe0](https://github.com/powerhouse-inc/renown/commit/92bffe0))
* fix(verify): an unrecorded release attestation is not Genuine ([2d8560a](https://github.com/powerhouse-inc/renown/commit/2d8560a))
* fix(verify): match recorded attestations on every signed field, require a zoned issuedAt ([8cb0b3c](https://github.com/powerhouse-inc/renown/commit/8cb0b3c))
* fix(verify): skip the organisation-rules check for apps no organisation publishes ([2082128](https://github.com/powerhouse-inc/renown/commit/2082128))
* test(e2e): settle each step of the /me organisations test; warm dev routes before the run ([0918a1c](https://github.com/powerhouse-inc/renown/commit/0918a1c))
* test(orgs): layout guards and CI for security, provenance, verify and reports ([39f0166](https://github.com/powerhouse-inc/renown/commit/39f0166))
* test(orgs): layout guards and CI for the organisation pages ([958b995](https://github.com/powerhouse-inc/renown/commit/958b995))
* feat(orgs): create an organisation and join by invite link ([e65b55f](https://github.com/powerhouse-inc/renown/commit/e65b55f))
* feat(orgs): manage apps and app transfers ([ebd1868](https://github.com/powerhouse-inc/renown/commit/ebd1868))
* feat(orgs): manage domains and webhooks ([fc02b32](https://github.com/powerhouse-inc/renown/commit/fc02b32))
* feat(orgs): manage pages and the members section ([a365147](https://github.com/powerhouse-inc/renown/commit/a365147))
* feat(orgs): manage security: owners, proposals, delegations, service accounts ([712dc38](https://github.com/powerhouse-inc/renown/commit/712dc38))
* feat(orgs): manage sign-in clients and the audit log ([3c1697f](https://github.com/powerhouse-inc/renown/commit/3c1697f))
* feat(orgs): manage teams and settings ([fb4f6c7](https://github.com/powerhouse-inc/renown/commit/fb4f6c7))
* feat(orgs): notifications, organisation switcher and memberships on /me ([4ee8d34](https://github.com/powerhouse-inc/renown/commit/4ee8d34))
* feat(orgs): organisation pages at /@handle, did.json and Member of ([0bb4bba](https://github.com/powerhouse-inc/renown/commit/0bb4bba))
* feat(orgs): organisation publishers on app pages and /apps?org ([7a34116](https://github.com/powerhouse-inc/renown/commit/7a34116))
* feat(orgs): renown-orgs client, signed-message copy and mutation registry ([48b1f3f](https://github.com/powerhouse-inc/renown/commit/48b1f3f))
* feat(orgs): report organisations and the platform admins' reports page ([aef7d5c](https://github.com/powerhouse-inc/renown/commit/aef7d5c))
* feat(orgs): security, transfer and integration client ([01189f9](https://github.com/powerhouse-inc/renown/commit/01189f9))
* feat(orgs): signed organisation writes through /api/org ([d3ae216](https://github.com/powerhouse-inc/renown/commit/d3ae216))
* feat(orgs): the /orgs directory ([f671cdf](https://github.com/powerhouse-inc/renown/commit/f671cdf))
* feat(verify): organisation rules, publishers and release attestations ([bce5459](https://github.com/powerhouse-inc/renown/commit/bce5459))
* docs: implementation plans for renown.id organisations (B1, B2) ([e326460](https://github.com/powerhouse-inc/renown/commit/e326460))

## 1.24.0 (2026-10-11)

* docs(verify): the example registration creates a bare profile on first run ([2bac5d0](https://github.com/powerhouse-inc/renown/commit/2bac5d0))
* test(e2e): make renown-writes safe beside other copies of itself ([c2ead50](https://github.com/powerhouse-inc/renown/commit/c2ead50))
* test(e2e): register /verify and /people in the layout invariants ([fe911e7](https://github.com/powerhouse-inc/renown/commit/fe911e7))
* fix(people): keep focus after load more, count code points, test stale answers ([ed9a3c8](https://github.com/powerhouse-inc/renown/commit/ed9a3c8))
* fix(people): never store search result pages ([aa27d78](https://github.com/powerhouse-inc/renown/commit/aa27d78))
* fix(profile): make the people-search switch visible when off ([b1b96a9](https://github.com/powerhouse-inc/renown/commit/b1b96a9))
* fix(verify): any revoked credential for an app key makes its operations and tokens revoked ([498aad9](https://github.com/powerhouse-inc/renown/commit/498aad9))
* fix(verify): cap did:key and share-fragment lengths, add fixed key vectors ([9d36aad](https://github.com/powerhouse-inc/renown/commit/9d36aad))
* fix(verify): claim no more than was checked ([73da955](https://github.com/powerhouse-inc/renown/commit/73da955))
* fix(verify): recompute legacy hashes, name apps from credentials, tighten token and revocation verdi ([2d5b387](https://github.com/powerhouse-inc/renown/commit/2d5b387))
* fix(verify): strip share links opened in an open tab, scrub them from analytics, honest date verdict ([1e98821](https://github.com/powerhouse-inc/renown/commit/1e98821))
* feat(people): opt-in people search ([f736968](https://github.com/powerhouse-inc/renown/commit/f736968))
* feat(profile): sign and save the people-search opt-in ([caf0aa9](https://github.com/powerhouse-inc/renown/commit/caf0aa9))
* feat(site): People in the nav, /verify and /people in the sitemap and the wallet check ([cb6e874](https://github.com/powerhouse-inc/renown/commit/cb6e874))
* feat(verify): /verify page with examples, verdict seal and private share links ([cc9335a](https://github.com/powerhouse-inc/renown/commit/cc9335a))
* feat(verify): check credentials, tokens, signed operations and DIDs client-side ([a13b933](https://github.com/powerhouse-inc/renown/commit/a13b933))
* feat(verify): detect pastes, decode P-256 app keys, share links in the fragment ([b8369b1](https://github.com/powerhouse-inc/renown/commit/b8369b1))

## 1.23.0 (2026-10-11)

* fix(identity): accent colour from the server; popover placement resets and follows resizes ([d87c463](https://github.com/powerhouse-inc/renown/commit/d87c463))
* fix(layout): surface guard accepts a panel that scrolls by itself ([e5a5148](https://github.com/powerhouse-inc/renown/commit/e5a5148))
* fix(media): refuse OG_MEDIA_HOSTS entries containing a backslash ([16238d3](https://github.com/powerhouse-inc/renown/commit/16238d3))
* fix(og): blur app covers, never render SVG, normalise OG_MEDIA_HOSTS ([ccf74ca](https://github.com/powerhouse-inc/renown/commit/ccf74ca))
* fix(og): refuse AVIF like the media route does ([2d45d3e](https://github.com/powerhouse-inc/renown/commit/2d45d3e))
* fix(site): only ask about a wallet switch once the wallet was seen on the session ([aa1b5c6](https://github.com/powerhouse-inc/renown/commit/aa1b5c6))
* fix(wallet): log the render error's name and a short message, never the stack ([cae3a82](https://github.com/powerhouse-inc/renown/commit/cae3a82))
* fix(wallet): show Sign-in could not load when the wallet code throws while rendering ([f47eee3](https://github.com/powerhouse-inc/renown/commit/f47eee3))
* test(e2e): keep the web flow's switchboard answers through another copy's reset ([56568b0](https://github.com/powerhouse-inc/renown/commit/56568b0))
* test(e2e): seed the wallet pairing in the account switch prompt layout state ([917bf1a](https://github.com/powerhouse-inc/renown/commit/917bf1a))
* test(e2e): settle skips infinite animations; home must yield a paint probe ([81a05fe](https://github.com/powerhouse-inc/renown/commit/81a05fe))
* test(layout): geometric layout guards, proven on hand-made pages ([58d25d3](https://github.com/powerhouse-inc/renown/commit/58d25d3))
* test(layout): layout invariants for every public page, both widths and themes, and open surfaces ([7cd8fa0](https://github.com/powerhouse-inc/renown/commit/7cd8fa0))
* test(og): cover the SHARP_TIMEOUT_SECONDS safety net with a slow raster pipeline ([0723e0d](https://github.com/powerhouse-inc/renown/commit/0723e0d))
* ci: run the layout guards and wallet/account e2e specs on every pull request ([b86f077](https://github.com/powerhouse-inc/renown/commit/b86f077))
* docs(og): metadata() parses an SVG in full but never renders it ([afec38f](https://github.com/powerhouse-inc/renown/commit/afec38f))
* feat(site): ask before switching when the wallet changes accounts ([3774f19](https://github.com/powerhouse-inc/renown/commit/3774f19))

## <small>1.22.3 (2026-10-11)</small>

* fix(media): allow public images to be embedded cross-site ([f38d5f2](https://github.com/powerhouse-inc/renown/commit/f38d5f2))

## <small>1.22.2 (2026-10-11)</small>

* fix(home): calm, continuous final call-to-action panel ([9676cbe](https://github.com/powerhouse-inc/renown/commit/9676cbe))
* fix(site): render the mobile menu outside the blurred header so it covers the screen ([ada56b7](https://github.com/powerhouse-inc/renown/commit/ada56b7))
* test(identity): pin the phone bottom sheets to the screen edge ([3140c6c](https://github.com/powerhouse-inc/renown/commit/3140c6c))

## <small>1.22.1 (2026-10-10)</small>

* fix(media): bound the same-origin byte route ([7cd8f94](https://github.com/powerhouse-inc/renown/commit/7cd8f94))
* perf(media): serve versioned images same-origin ([9ba479a](https://github.com/powerhouse-inc/renown/commit/9ba479a))
* perf(pages): prioritise and preload the LCP cover ([a236afe](https://github.com/powerhouse-inc/renown/commit/a236afe))
* refactor(og): share the allowlisted media fetch helper ([eb7fdd4](https://github.com/powerhouse-inc/renown/commit/eb7fdd4))

## 1.22.0 (2026-10-10)

* fix(a11y): check the page under RainbowKit's wrapper and meet AA contrast in light theme ([c77e719](https://github.com/powerhouse-inc/renown/commit/c77e719))
* fix(app-page): balanced layout, related apps in the main column, nofollow on Open app, UK dates, lab ([ef76acb](https://github.com/powerhouse-inc/renown/commit/ef76acb))
* fix(identity): keep identity art out of the olive and brown hues ([5706eb9](https://github.com/powerhouse-inc/renown/commit/5706eb9))
* fix(me): stop waiting for a profile read that never answers ([ca1c23b](https://github.com/powerhouse-inc/renown/commit/ca1c23b))
* fix(og): clamp long names, handles and taglines inside the card ([c4126df](https://github.com/powerhouse-inc/renown/commit/c4126df))
* fix(og): guarantee text contrast over covers, degrade the card when a cover fetch fails ([8ed71a0](https://github.com/powerhouse-inc/renown/commit/8ed71a0))
* fix(og): name legacy profiles like their page, bound sharp's CPU time, never 500 when drawing fails ([5c86913](https://github.com/powerhouse-inc/renown/commit/5c86913))
* fix(pages): server-computed identity art, safe-links-only apps, titles, descriptions, verification c ([110014d](https://github.com/powerhouse-inc/renown/commit/110014d))
* fix(profile): keep the Share panel on screen, one canonical URL, unsafe links count as no links ([51970b5](https://github.com/powerhouse-inc/renown/commit/51970b5))
* fix(seo): plain-text JSON-LD descriptions for profiles and apps ([56d56b1](https://github.com/powerhouse-inc/renown/commit/56d56b1))
* feat(app-page): cover or identity art, verification, plain-language stats, publisher and related app ([31aa8b0](https://github.com/powerhouse-inc/renown/commit/31aa8b0))
* feat(identity): deterministic identity art for profiles and apps ([6428af8](https://github.com/powerhouse-inc/renown/commit/6428af8))
* feat(identity): link services, profile names, server-side QR codes and JSON-LD ([a3a4a2e](https://github.com/powerhouse-inc/renown/commit/a3a4a2e))
* feat(og): draw profile and app cards on their identity art, or the app cover ([933fa17](https://github.com/powerhouse-inc/renown/commit/933fa17))
* feat(og): draw WebP, AVIF and SVG images by converting them with sharp on the Node runtime ([0f0eeaa](https://github.com/powerhouse-inc/renown/commit/0f0eeaa))
* feat(profile): identity-art hero, verification, sharing, owner view and activity on public profiles ([7b307a4](https://github.com/powerhouse-inc/renown/commit/7b307a4))
* fix(og,me): shorten long handles in the OG footer; only a TimeoutError counts as a timeout ([b2cbb9b](https://github.com/powerhouse-inc/renown/commit/b2cbb9b))
* perf(site): load the wallet stack only on wallet routes and fail the build if marketing pages ship i ([403607f](https://github.com/powerhouse-inc/renown/commit/403607f))
* refactor(wallet): decouple analytics, revoke errors and the OIDC issuer from the wallet stack ([065574b](https://github.com/powerhouse-inc/renown/commit/065574b))

## <small>1.21.1 (2026-10-09)</small>

* perf(apps): load the first row of app covers eagerly ([28fb7c4](https://github.com/powerhouse-inc/renown/commit/28fb7c4))
* fix(og): draw the card with a monogram when the image is WebP instead of falling back to the default ([4f2dcc0](https://github.com/powerhouse-inc/renown/commit/4f2dcc0))
* ci: pull buildkit from mirror.gcr.io to avoid Docker Hub rate limits ([0b9da0c](https://github.com/powerhouse-inc/renown/commit/0b9da0c))

## 1.21.0 (2026-10-09)

* build: pull node:22-alpine from the ECR public mirror to avoid Docker Hub rate limits in CI ([0d4aa6c](https://github.com/powerhouse-inc/renown/commit/0d4aa6c))
* test(apps): serve the logo in the lazy-loading check so it is not replaced by a monogram ([d78c3e2](https://github.com/powerhouse-inc/renown/commit/d78c3e2))
* test(profile-pages): read server HTML through the request fixture ([92d7292](https://github.com/powerhouse-inc/renown/commit/92d7292))
* fix(analytics): read the op_profile cookie in the browser, never into cached HTML ([c9af54b](https://github.com/powerhouse-inc/renown/commit/c9af54b))
* fix(apps): bounded directory reads, retries ended only by their own answer ([c0845d4](https://github.com/powerhouse-inc/renown/commit/c0845d4))
* fix(apps): settle stale directory requests, uncache chip-less pages, opaque logo badge ([53b1236](https://github.com/powerhouse-inc/renown/commit/53b1236))
* fix(developers): zDn app DID format, copy failure message, double-encoded user note ([f0034b0](https://github.com/powerhouse-inc/renown/commit/f0034b0))
* fix(home): app tile logo, final CTA motif, tighter rhythm, mobile app row, plain teaser fallback ([bc045ee](https://github.com/powerhouse-inc/renown/commit/bc045ee))
* fix(home): no-store on outages, safe highlight import, Renown-hosted hero logos ([5a566f9](https://github.com/powerhouse-inc/renown/commit/5a566f9))
* fix(me): download waits for the profile, bounded reads, quieter bearer log ([f7b31bf](https://github.com/powerhouse-inc/renown/commit/f7b31bf))
* fix(og): cache failure fallbacks briefly, and check font responses ([f5fa899](https://github.com/powerhouse-inc/renown/commit/f5fa899))
* fix(seo): harden the link-preview image fetches ([f4a8b01](https://github.com/powerhouse-inc/renown/commit/f4a8b01))
* fix(site): one focus ring per control, focusable plain code, motion-safe pulses ([a4f6285](https://github.com/powerhouse-inc/renown/commit/a4f6285))
* fix(site): tighten trust claims and stack the identity flow on mobile ([d1358c7](https://github.com/powerhouse-inc/renown/commit/d1358c7))
* feat(apps): app directory with category chips, load more and outage state ([d5a35d0](https://github.com/powerhouse-inc/renown/commit/d5a35d0))
* feat(developers): developer guide with a live connect link builder ([a7841a7](https://github.com/powerhouse-inc/renown/commit/a7841a7))
* feat(home): marketing homepage with identity constellation and featured apps ([db7254a](https://github.com/powerhouse-inc/renown/commit/db7254a))
* feat(home): network pulse from renownNetworkStats with threshold and count-up ([9023dd4](https://github.com/powerhouse-inc/renown/commit/9023dd4))
* feat(me): approval grouping, completeness, export and revoke with signature fallback ([ed645b0](https://github.com/powerhouse-inc/renown/commit/ed645b0))
* feat(me): your renown page with connected apps, sessions, revoke and data export ([0ea248b](https://github.com/powerhouse-inc/renown/commit/0ea248b))
* feat(seo): page meta helper and generated link-preview images ([e96f575](https://github.com/powerhouse-inc/renown/commit/e96f575))
* feat(seo): robots.txt and sitemap.xml with app profile URLs ([63171d8](https://github.com/powerhouse-inc/renown/commit/63171d8))
* feat(site): app profile listing, SSR timeouts and server-side highlighting ([2a834f3](https://github.com/powerhouse-inc/renown/commit/2a834f3))
* feat(site): design tokens and layout primitives ([9a675d9](https://github.com/powerhouse-inc/renown/commit/9a675d9))
* feat(site): header, footer, mobile drawer, error pages and auth chrome ([1531cc1](https://github.com/powerhouse-inc/renown/commit/1531cc1))
* feat(site): profile, app and editor pages on the site layout with OG cards ([025b5a0](https://github.com/powerhouse-inc/renown/commit/025b5a0))
* feat(site): trust and ecosystem pages ([cde90e7](https://github.com/powerhouse-inc/renown/commit/cde90e7))

## 1.20.0 (2026-10-09)

* feat: identity hub phases 2+3 (app pages, app stats) and connect-link fix ([a3faaea](https://github.com/powerhouse-inc/renown/commit/a3faaea))
* feat(apps): app profile reads, logo and cover media URLs, markdown subset ([03ac291](https://github.com/powerhouse-inc/renown/commit/03ac291))
* feat(apps): public app pages at /app/<did> ([8f28247](https://github.com/powerhouse-inc/renown/commit/8f28247))
* feat(apps): stat tiles, active users and top contributors on app pages ([dd53a69](https://github.com/powerhouse-inc/renown/commit/dd53a69))
* feat(profile): apps published and the Publisher badge; app page header polish ([c6cf057](https://github.com/powerhouse-inc/renown/commit/c6cf057))
* feat(profile): stats grouped by app on user profiles ([9489c13](https://github.com/powerhouse-inc/renown/commit/9489c13))
* fix(apps): anchor colors beat the global a{color:inherit} reset on app page links ([68090c4](https://github.com/powerhouse-inc/renown/commit/68090c4))
* fix(apps): fall back to the monogram when a server-rendered logo fails before hydration ([0c0a2e0](https://github.com/powerhouse-inc/renown/commit/0c0a2e0))
* fix(apps): keep top-contributor cards inside the page on narrow screens ([671c2d6](https://github.com/powerhouse-inc/renown/commit/671c2d6))
* fix(apps): versioned contributor avatars from the avatar ref; wrap metric labels and show descriptio ([c2535cc](https://github.com/powerhouse-inc/renown/commit/c2535cc))
* fix(auth): finish a connect link without returnUrl instead of crashing ([d10166e](https://github.com/powerhouse-inc/renown/commit/d10166e))
* fix(profile): keep stats cards inside the page on narrow screens ([dfdfc2c](https://github.com/powerhouse-inc/renown/commit/dfdfc2c))
* fix(profile): show only declared stats; reset cover failure on ref change ([e42617b](https://github.com/powerhouse-inc/renown/commit/e42617b))

## <small>1.19.1 (2026-10-09)</small>

* chore: merge identity hub phase 1 final fixes ([1816933](https://github.com/powerhouse-inc/renown/commit/1816933))
* fix(profile): versioned avatar URLs, header avoids /media without an avatar, 503 on switchboard outa ([ce34e85](https://github.com/powerhouse-inc/renown/commit/ce34e85))

## 1.19.0 (2026-10-09)

* chore: merge identity hub phase 1 ([86a70df](https://github.com/powerhouse-inc/renown/commit/86a70df))
* fix(ci): bake per-environment NEXT_PUBLIC_* into images, never push on PRs, no localhost in prod bui ([73811c9](https://github.com/powerhouse-inc/renown/commit/73811c9))
* fix(profile): editor read failures, modal crop dialog, save gating, field a11y and unsaved-changes g ([6bec365](https://github.com/powerhouse-inc/renown/commit/6bec365))
* fix(profile): ENS fills empty profile fields instead of overwriting edits ([9b2d75e](https://github.com/powerhouse-inc/renown/commit/9b2d75e))
* fix(profile): fall back to the identicon when a server-rendered avatar fails before hydration ([204ec1b](https://github.com/powerhouse-inc/renown/commit/204ec1b))
* fix(profile): keep long unbroken names and bios inside the editor on narrow screens ([4ba8183](https://github.com/powerhouse-inc/renown/commit/4ba8183))
* fix(profile): production switchboard fallback in one place, stricter media ids, uncached 5xx passthr ([1c60093](https://github.com/powerhouse-inc/renown/commit/1c60093))
* feat(profile): forward signed identity fields and relay field errors ([2fc1a86](https://github.com/powerhouse-inc/renown/commit/2fc1a86))
* feat(profile): profile editor with avatar upload, handle check and links ([58c188e](https://github.com/powerhouse-inc/renown/commit/58c188e))
* feat(profile): public /@handle pages, stable /media URLs and link previews ([92a55e6](https://github.com/powerhouse-inc/renown/commit/92a55e6))

## <small>1.18.1 (2026-10-09)</small>

* fix(deps): powerhouse 6.2.3 ([4f6ff5d](https://github.com/powerhouse-inc/renown/commit/4f6ff5d))
* ci: build staging images from deploy/staging ([43572a9](https://github.com/powerhouse-inc/renown/commit/43572a9))
* chore: powerhouse 6.2.3 and staging image ([18228df](https://github.com/powerhouse-inc/renown/commit/18228df))

## 1.18.0 (2026-10-02)

* feat(auth): accept expiresInDays on the app and console flows ([d6d4375](https://github.com/powerhouse-inc/renown/commit/d6d4375))
* feat(auth): thread a requested credential validity through the auth hooks ([2c59dcf](https://github.com/powerhouse-inc/renown/commit/2c59dcf))
* feat(credential): parse and describe a requested credential validity ([c917d6f](https://github.com/powerhouse-inc/renown/commit/c917d6f))

## <small>1.17.2 (2026-09-28)</small>

* fix(privy): create the embedded wallet when Privy skipped it at login ([dece736](https://github.com/powerhouse-inc/renown/commit/dece736))
* fix(privy): only end the session if no wallet appears after a failed create ([5fb877d](https://github.com/powerhouse-inc/renown/commit/5fb877d))

## <small>1.17.1 (2026-09-28)</small>

* fix(auth): fall back to Confirm when a silent sign fails or never settles ([3bcc50f](https://github.com/powerhouse-inc/renown/commit/3bcc50f))

## 1.17.0 (2026-09-28)

* test(e2e): add a scriptable stub switchboard for API-route tests ([f949a79](https://github.com/powerhouse-inc/renown/commit/f949a79))
* test(e2e): cover profile updates and the browser revoke paths ([6615d36](https://github.com/powerhouse-inc/renown/commit/6615d36))
* feat(api): add signed profile updates through renown_upsertProfile ([403cdb9](https://github.com/powerhouse-inc/renown/commit/403cdb9))
* feat(api): write credentials through the renown_* mutations ([fc8f7a5](https://github.com/powerhouse-inc/renown/commit/fc8f7a5))
* feat(auth): add a login-time profile refresh for changed ENS data ([f9152c7](https://github.com/powerhouse-inc/renown/commit/f9152c7))
* feat(auth): add the canonical Renown signed-write messages ([e6b0067](https://github.com/powerhouse-inc/renown/commit/e6b0067))
* feat(auth): refresh the ENS profile at login and report failed revokes ([3236097](https://github.com/powerhouse-inc/renown/commit/3236097))
* feat(auth): sign credential revocations with the session wallet ([c29d346](https://github.com/powerhouse-inc/renown/commit/c29d346))

## 1.16.0 (2026-09-26)

* test(oidc): e2e coverage for /oidc/login ([a40c3ec](https://github.com/powerhouse-inc/renown/commit/a40c3ec))
* test(oidc): mock the issuer the page actually resolves ([91a33e0](https://github.com/powerhouse-inc/renown/commit/91a33e0))
* fix(credential): send action timestamps as ISO strings ([39ffd58](https://github.com/powerhouse-inc/renown/commit/39ffd58))
* fix(oidc): reset denied/error state across a client-side navigation ([b6bea1b](https://github.com/powerhouse-inc/renown/commit/b6bea1b))
* feat(oidc): sign-in page for Renown OIDC ([51163c2](https://github.com/powerhouse-inc/renown/commit/51163c2))

## 1.15.0 (2026-09-24)

* feat(analytics): Umami respects Do Not Track, drops query strings, records Web Vitals ([639b937](https://github.com/powerhouse-inc/renown/commit/639b937))

## 1.14.0 (2026-09-24)

* feat(analytics): Umami tracking ([8202e82](https://github.com/powerhouse-inc/renown/commit/8202e82))

## 1.13.0 (2026-07-21)

* feat(api): add /api/switchboard discovery endpoint ([e934406](https://github.com/powerhouse-inc/renown/commit/e934406))

## <small>1.12.3 (2026-07-21)</small>

* fix(api): move allowCors out of pages/api to stop /api/* hanging ([6f0f3bd](https://github.com/powerhouse-inc/renown/commit/6f0f3bd))

## <small>1.12.2 (2026-07-06)</small>

* fix(auth): keep return-to-host button on one line ([8e8d4e7](https://github.com/powerhouse-inc/renown/commit/8e8d4e7))

## <small>1.12.1 (2026-07-02)</small>

* fix(api): preserve graceful degradation while keeping perf ([5abc58c](https://github.com/powerhouse-inc/renown/commit/5abc58c))
* perf(api): cut GraphQL round-trips in login routes ([0a51c42](https://github.com/powerhouse-inc/renown/commit/0a51c42))

## 1.12.0 (2026-06-29)

* feat: update RenownLogo component for Vetra variant (#2783) ([0529263](https://github.com/powerhouse-inc/renown/commit/0529263)), closes [#2783](https://github.com/powerhouse-inc/renown/issues/2783)

## 1.11.0 (2026-06-15)

* feat: hide topbar login button during auth confirm flows ([8a44f62](https://github.com/powerhouse-inc/renown/commit/8a44f62))

## <small>1.10.3 (2026-06-15)</small>

* fix: return stored eip712 domain directly in credential api response ([f6f1385](https://github.com/powerhouse-inc/renown/commit/f6f1385))

## <small>1.10.2 (2026-06-03)</small>

* fix: pin @faker-js/faker to 8.4.1 (CJS) to stop Vercel runtime crash ([8de4e74](https://github.com/powerhouse-inc/renown/commit/8de4e74))

## <small>1.10.1 (2026-06-03)</small>

* fix: declare packageManager pnpm@10.1.0 (fix Vercel build) ([a2d5870](https://github.com/powerhouse-inc/renown/commit/a2d5870))
* fix: move pnpm overrides into pnpm-workspace.yaml ([d94654b](https://github.com/powerhouse-inc/renown/commit/d94654b))
* fix: update dockerfile to include NEXT_PUBLIC vars ([5e7e7b5](https://github.com/powerhouse-inc/renown/commit/5e7e7b5))
* fix: valid pnpm-workspace.yaml (unblock CI + Vercel builds) ([1093180](https://github.com/powerhouse-inc/renown/commit/1093180))
* ci: pass OpenPanel NEXT_PUBLIC build-args to the image build ([8a910df](https://github.com/powerhouse-inc/renown/commit/8a910df))
* chore: attaching all the data we have in indent ([15c5119](https://github.com/powerhouse-inc/renown/commit/15c5119))
* chore: slimming comments ([0dee3b9](https://github.com/powerhouse-inc/renown/commit/0dee3b9))
* refactor: renaming a few things to line up with other projects, also steal the initial page landing  ([6c51671](https://github.com/powerhouse-inc/renown/commit/6c51671))
* initial openpanel implementation ([94a2f04](https://github.com/powerhouse-inc/renown/commit/94a2f04))

## 1.10.0 (2026-05-19)

* feat(auth): add loading and pre-login components for improved user experience during authentication ([5e5ab68](https://github.com/powerhouse-inc/renown/commit/5e5ab68))
* feat(auth): add Privy authentication provider and integrate with wallet adapter ([a270357](https://github.com/powerhouse-inc/renown/commit/a270357))
* feat(auth): enhance Privy authentication flow with provisioning state and loading indicators ([2d2b709](https://github.com/powerhouse-inc/renown/commit/2d2b709))
* feat(auth): implement console flow components for enhanced CLI authorization experience ([9abb19f](https://github.com/powerhouse-inc/renown/commit/9abb19f))
* feat(auth): implement last used login method tracking in login buttons ([1614d4f](https://github.com/powerhouse-inc/renown/commit/1614d4f))
* feat(auth): improve auto-sign functionality and manage revoked addresses in web flow ([0df2870](https://github.com/powerhouse-inc/renown/commit/0df2870))
* feat(auth): introduce useAuthFlow hook for streamlined authorization state management and UI renderi ([09c5761](https://github.com/powerhouse-inc/renown/commit/09c5761))
* feat(auth): update authorization messages for clarity in console and web flows ([fcd2433](https://github.com/powerhouse-inc/renown/commit/fcd2433))
* feat(styles): add cursor pointer for links and buttons to enhance user interaction ([c248ea4](https://github.com/powerhouse-inc/renown/commit/c248ea4))
* feat(wallet): enhance wallet adapter and orchestrator with session management and state subscription ([38085d0](https://github.com/powerhouse-inc/renown/commit/38085d0))
* fix(auth): update loading messages for authorization and revocation actions ([db335de](https://github.com/powerhouse-inc/renown/commit/db335de))

## <small>1.9.2 (2026-05-13)</small>

* fix: profile page on Vercel environment ([1cccc67](https://github.com/powerhouse-inc/renown/commit/1cccc67))

## <small>1.9.1 (2026-05-13)</small>

* fix(profile): transpile @rainbow-me/rainbowkit for Vercel SSR ([d592472](https://github.com/powerhouse-inc/renown/commit/d592472))
* Merge branch 'main' of https://github.com/powerhouse-inc/renown ([69bc857](https://github.com/powerhouse-inc/renown/commit/69bc857))
* chore: update TypeScript routes import and specify Node.js engine version in package.json ([2aa1b1d](https://github.com/powerhouse-inc/renown/commit/2aa1b1d))

## 1.9.0 (2026-05-13)

* Merge branch 'main' into chore/upgrade-deps ([93532bb](https://github.com/powerhouse-inc/renown/commit/93532bb))
* feat: integrate next-themes for theme management to avoid theme flickering ([aa3cc62](https://github.com/powerhouse-inc/renown/commit/aa3cc62))
* fix: lint issues after migration to react 19 ([ddbb3cc](https://github.com/powerhouse-inc/renown/commit/ddbb3cc))
* fix: normalize Ethereum address format in profile API ([ee03581](https://github.com/powerhouse-inc/renown/commit/ee03581))
* chore: add ESLint and Next.js configuration files, update TypeScript settings, and modify package de ([1e13bf3](https://github.com/powerhouse-inc/renown/commit/1e13bf3))
* chore: upgrade tailwind and fix light mode theme ([e90da3e](https://github.com/powerhouse-inc/renown/commit/e90da3e))
* chore: upgrade tailwind and fix light mode theme ([176d9f4](https://github.com/powerhouse-inc/renown/commit/176d9f4))
* refactor: update Renown integration and dependencies ([3808ab3](https://github.com/powerhouse-inc/renown/commit/3808ab3))

## <small>1.8.2 (2026-05-06)</small>

* fix: improve light-mode contrast on profile view ([ab4b05c](https://github.com/powerhouse-inc/renown/commit/ab4b05c)), closes [#2502](https://github.com/powerhouse-inc/renown/issues/2502)

## <small>1.8.1 (2026-04-29)</small>

* chore: remove unused files, deps, and exports flagged by knip ([5f16ad1](https://github.com/powerhouse-inc/renown/commit/5f16ad1))
* fix: improve credential lookup and session rehydration ([38e2220](https://github.com/powerhouse-inc/renown/commit/38e2220))

## 1.8.0 (2026-04-29)

* feat: simplify wallet integration ([5d14305](https://github.com/powerhouse-inc/renown/commit/5d14305))

## <small>1.7.2 (2026-04-29)</small>

* fix: resolve document id when revoking credential ([2a1a7d2](https://github.com/powerhouse-inc/renown/commit/2a1a7d2))

## <small>1.7.1 (2026-04-21)</small>

* fix: updating remanining usage of connectId to appId ([b03b555](https://github.com/powerhouse-inc/renown/commit/b03b555))

## 1.7.0 (2026-04-21)

* feat: support multiple apps in auth flow ([535e56b](https://github.com/powerhouse-inc/renown/commit/535e56b))

## <small>1.6.12 (2026-04-02)</small>

* fix: wait for credential indexing before redirecting back to app ([20406a5](https://github.com/powerhouse-inc/renown/commit/20406a5))

## <small>1.6.11 (2026-03-26)</small>

* fix: revert parentIdentifier — user drives don't exist yet ([9b9653a](https://github.com/powerhouse-inc/renown/commit/9b9653a))

## <small>1.6.10 (2026-03-26)</small>

* fix: pass parentIdentifier (driveId) when creating documents ([5850777](https://github.com/powerhouse-inc/renown/commit/5850777))

## <small>1.6.9 (2026-03-26)</small>

* fix: use numeric timestampUtcMs in actions (not string) ([4d669f9](https://github.com/powerhouse-inc/renown/commit/4d669f9))

## <small>1.6.8 (2026-03-26)</small>

* fix: use JSONObject type for mutateDocument actions parameter ([b49a6f6](https://github.com/powerhouse-inc/renown/commit/b49a6f6))

## <small>1.6.7 (2026-03-26)</small>

* fix: use v6 ActionInput format for mutateDocument calls ([361f6a9](https://github.com/powerhouse-inc/renown/commit/361f6a9))

## <small>1.6.6 (2026-03-25)</small>

* fix: force rebuild for v6 API changes ([b626664](https://github.com/powerhouse-inc/renown/commit/b626664))

## <small>1.6.5 (2026-03-25)</small>

* fix: create documents without parentIdentifier for now ([28335af](https://github.com/powerhouse-inc/renown/commit/28335af))

## <small>1.6.4 (2026-03-25)</small>

* fix: update GraphQL mutations to v6 reactor API ([9371c07](https://github.com/powerhouse-inc/renown/commit/9371c07))

## <small>1.6.3 (2026-03-25)</small>

* fix: pass app DID to subgraph query instead of filtering client-side ([fd60645](https://github.com/powerhouse-inc/renown/commit/fd60645))
* fix: UI credential check ([a2d5377](https://github.com/powerhouse-inc/renown/commit/a2d5377))

## <small>1.6.2 (2026-03-06)</small>

* fix: filter credentials correctly ([09f583e](https://github.com/powerhouse-inc/renown/commit/09f583e))
* ci: add Vetra container registry publishing ([1c3266f](https://github.com/powerhouse-inc/renown/commit/1c3266f))

## <small>1.6.1 (2026-01-19)</small>

* fix: use renown prod endpoint by default ([8e22fde](https://github.com/powerhouse-inc/renown/commit/8e22fde))
* chore: small console flow improvements ([14cd5f1](https://github.com/powerhouse-inc/renown/commit/14cd5f1))
* chore: updated console flow ([31596b4](https://github.com/powerhouse-inc/renown/commit/31596b4))

## 1.6.0 (2025-12-10)

* feat: added console flow login ([b09d6d7](https://github.com/powerhouse-inc/renown/commit/b09d6d7))

## 1.5.0 (2025-12-05)

* feat: added user login ([d4d0c46](https://github.com/powerhouse-inc/renown/commit/d4d0c46))

## <small>1.4.2 (2025-12-05)</small>

* fix: improved flow and profile page ([082deee](https://github.com/powerhouse-inc/renown/commit/082deee))

## <small>1.4.1 (2025-12-05)</small>

* fix: store username and image ([7472bf6](https://github.com/powerhouse-inc/renown/commit/7472bf6))

## 1.4.0 (2025-11-13)

* feat: user drives storing eip712 credentials and renown user profile ([f7d3955](https://github.com/powerhouse-inc/renown/commit/f7d3955))

## <small>1.3.5 (2025-10-21)</small>

* fix: use proper vc as renown credential payload ([b1ff6b6](https://github.com/powerhouse-inc/renown/commit/b1ff6b6))

## <small>1.3.4 (2025-10-20)</small>

* fix: renown credential creation ([1019f4d](https://github.com/powerhouse-inc/renown/commit/1019f4d))

## <small>1.3.3 (2025-10-20)</small>

* fix: api auth credential route ([3ef7cb6](https://github.com/powerhouse-inc/renown/commit/3ef7cb6))
* chore: updated dockerfile to node22 ([67500ee](https://github.com/powerhouse-inc/renown/commit/67500ee))

## <small>1.3.2 (2025-10-20)</small>

* fix: reenabled deprecated route for backward compatibility ([a0fda2b](https://github.com/powerhouse-inc/renown/commit/a0fda2b))

## <small>1.3.1 (2025-10-20)</small>

* fix: use new renown credential mutations ([afbd9c4](https://github.com/powerhouse-inc/renown/commit/afbd9c4))

## 1.3.0 (2025-10-20)

* feat: store verifiable credential ([91737a8](https://github.com/powerhouse-inc/renown/commit/91737a8))

## <small>1.2.2 (2025-10-20)</small>

* fix: updated profile graphql query ([2e0b7e5](https://github.com/powerhouse-inc/renown/commit/2e0b7e5))

## <small>1.2.1 (2025-10-20)</small>

* fix: use new renown package queries ([f4b21f7](https://github.com/powerhouse-inc/renown/commit/f4b21f7))

## 1.2.0 (2025-10-17)

* feat: sign jwts ([a504720](https://github.com/powerhouse-inc/renown/commit/a504720))

## <small>1.1.3 (2025-10-16)</small>

* fix: did jwt auth ([c292bb8](https://github.com/powerhouse-inc/renown/commit/c292bb8))

## <small>1.1.2 (2025-10-16)</small>

* fix: eth sign ([fd1e085](https://github.com/powerhouse-inc/renown/commit/fd1e085))
* fix: node version ([2b23ee0](https://github.com/powerhouse-inc/renown/commit/2b23ee0))

## <small>1.1.1 (2025-10-15)</small>

* fix: use new switchboard endpoint env var ([b97a526](https://github.com/powerhouse-inc/renown/commit/b97a526))

## 1.1.0 (2025-10-15)

* feat: added profile page ([51f43b2](https://github.com/powerhouse-inc/renown/commit/51f43b2))

## <small>1.0.1 (2025-10-15)</small>

* fix: removed public dir from dockerfile ([be18ceb](https://github.com/powerhouse-inc/renown/commit/be18ceb))
* chore: removed old workflows ([edcebde](https://github.com/powerhouse-inc/renown/commit/edcebde))

## 1.0.0 (2025-10-15)

* fix: docker build ([0a00d49](https://github.com/powerhouse-inc/renown/commit/0a00d49))
* fix: remove ceramic ([b16d1e9](https://github.com/powerhouse-inc/renown/commit/b16d1e9))
* feat: added cors headers ([9ebe73b](https://github.com/powerhouse-inc/renown/commit/9ebe73b))
* feat: added landing page style ([5032669](https://github.com/powerhouse-inc/renown/commit/5032669))
* feat: added support for ceramic node ([364ad54](https://github.com/powerhouse-inc/renown/commit/364ad54))
* feat: added support for returnUrl ([e6790dc](https://github.com/powerhouse-inc/renown/commit/e6790dc))
* feat: added support for revoking credentials ([75a5e48](https://github.com/powerhouse-inc/renown/commit/75a5e48))
* feat: added support for setting network and chain ([8ee768a](https://github.com/powerhouse-inc/renown/commit/8ee768a))
* feat: added time logging to ceramic calls ([0d28aa2](https://github.com/powerhouse-inc/renown/commit/0d28aa2))
* feat: changed credential schema to fake powerhouse url ([d96fd48](https://github.com/powerhouse-inc/renown/commit/d96fd48))
* feat: go to previous page when auth is cancelled ([011b2cf](https://github.com/powerhouse-inc/renown/commit/011b2cf))
* feat: landing page fixes ([14f013c](https://github.com/powerhouse-inc/renown/commit/14f013c))
* feat: removed attestation code ([3ef8705](https://github.com/powerhouse-inc/renown/commit/3ef8705))
* feat: support setting network in url ([cc7e2e6](https://github.com/powerhouse-inc/renown/commit/cc7e2e6))
* feat: update deps and auth dialog ([62c73ed](https://github.com/powerhouse-inc/renown/commit/62c73ed))
* feat: updated deeplink login url ([908c187](https://github.com/powerhouse-inc/renown/commit/908c187))
* feat: updated deps ([e031b19](https://github.com/powerhouse-inc/renown/commit/e031b19))
* ci: added build and deploy workflow ([81425c9](https://github.com/powerhouse-inc/renown/commit/81425c9))
* ci: added docker publish ([1abb3c7](https://github.com/powerhouse-inc/renown/commit/1abb3c7))
* chore: added build parameter ([a5be710](https://github.com/powerhouse-inc/renown/commit/a5be710))
* chore: added build params ([52f6371](https://github.com/powerhouse-inc/renown/commit/52f6371))
* chore: added env example ([08f1959](https://github.com/powerhouse-inc/renown/commit/08f1959))
* chore: deploy only on main ([6be59f3](https://github.com/powerhouse-inc/renown/commit/6be59f3))
* wip: feat: Docker build ([4a3ce34](https://github.com/powerhouse-inc/renown/commit/4a3ce34))
* add steps ([d607990](https://github.com/powerhouse-inc/renown/commit/d607990))
* Add support for private key as env variable ([e03342d](https://github.com/powerhouse-inc/renown/commit/e03342d))
* Added attestation flow ([db3d580](https://github.com/powerhouse-inc/renown/commit/db3d580))
* Added credential getter in API and added support for filtering by issuer and subject ([fb4a254](https://github.com/powerhouse-inc/renown/commit/fb4a254))
* Changed network to sepolia and added support for deeplink ([70f1148](https://github.com/powerhouse-inc/renown/commit/70f1148))
* create and store eip712 credential on ceramic ([884badf](https://github.com/powerhouse-inc/renown/commit/884badf))
* Fixed types ([dbb1ded](https://github.com/powerhouse-inc/renown/commit/dbb1ded))
* Implemented Challenge-Response auth and JWT generation ([445ccc3](https://github.com/powerhouse-inc/renown/commit/445ccc3))
* Initial commit from create-rainbowkit ([afe7c40](https://github.com/powerhouse-inc/renown/commit/afe7c40))
* Sign JWT with private key ([a338469](https://github.com/powerhouse-inc/renown/commit/a338469))
* small style fixes ([4091c89](https://github.com/powerhouse-inc/renown/commit/4091c89))
* update readme ([b2b22e2](https://github.com/powerhouse-inc/renown/commit/b2b22e2))
* Updated UI ([23dc45f](https://github.com/powerhouse-inc/renown/commit/23dc45f))
* Use siwe auth ([78ee61e](https://github.com/powerhouse-inc/renown/commit/78ee61e))
