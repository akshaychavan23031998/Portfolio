# Portfolio Seven-Point Upgrade Plan

## 1. Objective

This is a seven-point additive portfolio content upgrade. The goal is to strengthen Full Stack, Backend, and GenAI positioning without changing the existing portfolio architecture, design language, or runtime behavior.

The implementation will be minimal, data-driven, responsive, accessible, content-accurate, test-backed, and easy to review as one coherent change. It will not redesign the portfolio, replace the reference-HTML system, upgrade dependencies, or refactor unrelated code.

## 2. Current Architecture Constraints

- The homepage is built from the protected `akshay-engineering-portfolio-final-responsive-fixed.html` document.
- `src/app/page.tsx` reads the reference body server-side, removes embedded scripts, and injects selected TypeScript data through controlled string transformations.
- `src/config/site.ts` and `src/data/*.ts` are the preferred sources of truth wherever the existing injection path supports the requested content.
- React client bridges attach behavior to injected DOM; `EmailJsContactBridge` owns the active contact form bridge and `ProjectCaseStudyModal` owns shared case-study behavior.
- `public/reference-runtime.js` controls existing reference interactions such as theme, filters, reveal behavior, ticker/cursor effects, and command palette behavior.
- Case-study routes and sitemap entries derive from `caseStudyProjects` in `src/data/projects.ts`.
- Project cards expect local image assets and are transformed into the reference markup by `page.tsx`.
- Existing unit and Playwright tests contain assumptions about counts, ordering, content, assets, and selectors.
- Visual parity with the reference HTML is intentional. The reference HTML, runtime, selectors, CSS layers, and migration scripts are protected infrastructure.

These constraints favor data/config updates and small, explicit injection adjustments over direct edits to reference markup. Direct reference HTML edits are not planned. If a requested display string has no safe injection path, implementation must stop and flag that exception for review before editing the protected file.

## 3. Seven Requested Changes — Requirement Matrix

| # | Requested change | Primary source of truth | Likely files affected | Behavioral impact | Regression risk | Tests affected |
|---|---|---|---|---|---|---|
| 1 | Hero role line | Reference markup plus `page.tsx` replacement path, after inspection | `src/app/page.tsx`, possibly protected HTML only if no injection path | Display copy only | Medium | E2E homepage/content assertions |
| 2 | Technical skills expansion | `src/data/skills.ts` and page injection | `src/data/skills.ts`, `src/app/page.tsx`, `src/app/reference.css`, unit/E2E tests | Eight capability cards and more pills | High | `skills.test.ts`, reference/performance tests, Playwright |
| 3 | TerraByte / PlotPix experience | `src/data/experience.ts` | `src/data/experience.ts`, `src/app/page.tsx`, E2E tests | Experience count/order/content | Medium | experience assertions |
| 4 | LeanGraphAI and DocLens | `src/data/projects.ts` plus authentic local assets | `src/data/projects.ts`, `public/images/projects/*`, tests, possibly injection | 12 → 14 projects, routes, cards, filters, sitemap | High | project, routing, grid, modal, E2E |
| 5 | Engineering Labs improvement | Reference content and verified project evidence | `src/app/page.tsx` if injectable; protected HTML only if unavoidable; tests | Shorter, non-duplicative lab narrative | Medium | homepage/E2E content assertions |
| 6 | LeetCode endpoint/contact update | `src/config/site.ts` plus injected/reference content | `src/config/site.ts`, `src/app/page.tsx` if needed, tests | Correct social URL and new contact link | Low | E2E/social-link assertions |
| 7 | Remove View 404/custom showcase | Reference footer and `src/app/not-found.tsx` | `src/app/page.tsx` or protected HTML if required, `src/app/not-found.tsx`, tests | Removes showcase link while preserving 404 | Medium | E2E invalid-route assertions |
| Related cleanup | Production URL and stale positioning copy | `siteConfig`, reference injection/content | `src/config/site.ts`, `src/app/page.tsx` if supported | SEO and positioning consistency | Medium | metadata/sitemap/Playwright where available |

## 4. Change 1 — Hero Positioning

Current display text:

```text
Full Stack Engineer · Product Engineer · Backend-minded
```

Target display text:

```text
Full Stack Developer · Backend Developer · GenAI Developer
```

Implementation steps:

1. Locate the exact hero text in the reference body and determine whether `page.tsx` already has a safe replacement/injection path.
2. Prefer a single explicit replacement in `page.tsx` or a centralized content value; do not use a broad global replacement.
3. Preserve the existing DOM, separators, typography, spacing, reveal/animation behavior, and responsive rules.
4. Search all role wording separately. Do not alter historical job titles or unrelated descriptions.
5. Review `siteConfig.title` independently. The hero display text, SEO title, and historical experience titles are separate concerns. Align `siteConfig.title` only if the resulting metadata remains accurate and intentional.

No global replacement of `Full Stack Engineer`, `Product Engineer`, or `Backend-minded` is permitted.

The hero text must become exactly `Full Stack Developer · Backend Developer · GenAI Developer`. This display copy is separate from SEO metadata: `siteConfig.title` may be updated independently to an accurate SEO-friendly title, but no global string replacement is allowed. Historical job titles and experience names must not be altered.

## 5. Change 2 — Skills Architecture

The current data contains six groups and `page.tsx` has targeted injections for specific skills. The target is eight groups:

### Frontend Systems

React.js, Next.js, TypeScript, JavaScript, Redux Toolkit, HTML5, CSS3, Tailwind CSS, Ant Design, Responsive UI, Virtualization.

### Backend & APIs

Node.js, Express.js, Go, Gin Framework, REST APIs, GraphQL, gRPC, tRPC, WebSockets, Socket.IO, OAuth 2.0, JWT, RBAC, Zod, Swagger.

### GenAI & LLM Engineering

LLMs, Prompt Engineering, LangChain, LangGraph, RAG, AI Agents, Multi-Agent Systems, Tool Calling, Embeddings, Vector Databases, GraphRAG, MCP, LangSmith.

### Data & Caching

MongoDB, PostgreSQL, Redis, SQL, Prisma ORM, Mongoose ODM, Indexing, Transactions, Caching.

### Architecture & Distributed Systems

Microservices, System Design, Event-Driven Architecture, Kafka, RabbitMQ, CQRS, Saga Pattern, Event Sourcing, Transactional Outbox, CDC, Distributed Locks, Background Jobs, Rate Limiting.

### Testing & Quality

Jest, Playwright, JUnit, Mockito, JaCoCo, SonarQube, Supertest, k6.

### DevOps & Cloud

Git, GitHub Actions, Docker, Kubernetes, AWS, GCP, Vercel, Sentry, Prometheus, Grafana, PM2, CI/CD.

### Product Integrations

Gemini API, Razorpay, ImageKit, MSG91, Mailgun, Analytics, Retry Workflows.

Implementation plan:

- Update `src/data/skills.ts` to eight normalized groups.
- Use consistent presentation names: `Go` rather than both Go/Golang, `Redux Toolkit` rather than duplicate Redux entries, `REST APIs`, `Mongoose ODM`, and `Retry Workflows`.
- Inspect `page.tsx` skill-specific patches. Replace brittle one-off skill insertion only where needed to support the new groups; retain the existing reference markup and visual structure wherever possible.
- Prefer a generalized, deterministic group-to-reference mapping if the existing reference contains stable group containers. If not, use the smallest explicit insertion approach and document the selectors.
- Expand the capability-card structure from six to eight only through the existing markup/injection path. Do not reduce font size or make dense pills unreadable.
- Inspect `reference.css` grid and responsive rules before any CSS change. Adjust only the capability grid rules required for eight cards, preserving existing breakpoints and avoiding horizontal overflow.
- Verify desktop, tablet, mobile, focus states, readable line wrapping, and card balance.

Tests must update expected group/card counts and assert representative GenAI, backend, and integration skills. Tests must also assert no duplicate normalized concepts and no overflow-specific regression.

## 6. Change 3 — TerraByte / PlotPix Experience

Add this item first in `src/data/experience.ts`, without changing the experience component architecture:

```text
SEP 2026 — NOV 2026
Software Development Engineer I
TerraByte Technologies Pvt Ltd (PlotPix) · Bengaluru
OTT
```

Bullets:

```text
Built PlotPix’s end-to-end observability system using Sentry, Flutter, Node.js, SQLite and NAS, enabling P0/P1 monitoring and improving bug tracking from 10% to 60%.
Automated 2 AM IST Playwright health checks in TypeScript for playback, paywalls, chat and subtitles, enabling early detection of production failures.
Developed Story Vault, enabling Booster subscribers to permanently unlock one story per month and increasing retention from 10% to 35%.
Built customized payment-recovery links across CodaPay, Stripe and StarButton, enabling users to retry failed payments.
```

The existing `page.tsx` assumptions for Maybank and Opethic tags must be reviewed. The injection should remain deterministic and must not accidentally replace the new `OTT` tag or depend on the item being at a fixed index. The final order is TerraByte, SuperAGI, Maybank, Opethic. Tests must change the experience count from three to four and assert order, date, company, role, and tag.

## 7. Change 4 — LeanGraphAI + DocLens

These are the highest-risk additions because they affect project count, ordering, images, card transformations, case studies, routes, filters, and sitemap generation. Both projects must use the existing `Project` model and shared modal/route architecture. No special-case UI is planned.

Both projects must remain included in the existing `caseStudyProjects` derivation by following the current `hasCaseStudy` convention in `src/data/projects.ts`. Case-study data must not be added while accidentally excluding either project from route generation. Their inclusion must make the shared case-study modal, `/projects/leangraphai`, `/projects/doclens`, sitemap entries, and static generation work through the existing architecture.

### LeanGraphAI

Planned fields:

```text
title: LeanGraphAI
slug: leangraphai
label: LOCAL-FIRST AI ENGINEERING
categories: AI, Backend, Full Stack
cardTechnologies: Python, FastAPI, React, GraphRAG, SQLite, Ollama
GitHub: https://github.com/akshaychavan23031998/LeanGraphAI
```

Full technologies will be limited to repository-supported terms, expected to include Python, FastAPI, React, TypeScript, SQLite, NumPy, Sentence Transformers, RAG, GraphRAG, Knowledge Graphs, Ollama, and Docker where verified.

The case study will use existing fields:

- `summary`: local-first document intelligence that answers from verified evidence while avoiding unnecessary generation.
- `problem`: always-calling RAG pipelines add resource cost and still require provenance validation.
- `solution`: separate retrieval, deterministic proof/reasoning, bounded graph traversal, optional generation, and validation.
- `architecture`: PDF/versioned pages and chunks → local embeddings plus SQLite/NumPy and source-backed graph → adaptive routing → verified answer or bounded Ollama generation → validation → citations/abstention.
- `architectureNote`: generation is optional and provenance is preserved.
- `graphModel`: only if repository labels and relationships fit the existing schema cleanly; no invented graph vocabulary.
- `features`: PDF lifecycle, hybrid retrieval, graph traversal, adaptive inference, citations, safe abstention, optional Ollama, tools/agents, SDK/CLI, evaluation/observability.
- `engineeringFocus`: evidence-first reasoning, retrieval/generation separation, provenance, local inference, bounded traversal, deterministic fallback, resource guarding, citation validation, distribution hardening.
- `result`: controlled evaluation language only.
- `decisionLog`: generation is not the default answer path; failure modes and future iteration must reflect repository evidence.

Required qualified metrics:

```text
1,717 automated tests
58/70 requests without LLM generation = 82.86%
12 vs 25 LLM calls = 52% fewer
11/11 expected abstentions
55/55 citation-audit checks
```

These must be explicitly described as controlled Project 12/development evaluation results, never as universal production guarantees.

### DocLens

Planned fields:

```text
title: DocLens
slug: doclens
label: SOURCE-GROUNDED RAG
categories: AI, Backend, Full Stack
cardTechnologies: Next.js, TypeScript, PostgreSQL, pgvector, Gemini, Express
GitHub: https://github.com/akshaychavan23031998/doclens
Live: https://doclens-sigma.vercel.app/login
```

The case study will represent only repository-backed behavior, including private PDF upload, Supabase authentication/storage, direct signed upload, tenant isolation, active document versions, preservation of the last good version after failed replacement, page-aware `unpdf` extraction, deterministic chunking, Gemini embeddings, pgvector, PostgreSQL full-text search, hybrid retrieval, source-grounded generation, page citations, persisted citation metadata, prompt-injection containment, `clientRequestId` idempotency, bounded Gemini retries, safe abstention, 95 backend tests, controlled RAG evaluation, and the Vercel serverless PDF-runtime lesson.

Case-study prose must distinguish controlled tests/evaluation from production-wide claims. Failure modes and future iteration must come from repository evidence.

### Asset gate

Every project card must retain a legitimate local image. Before implementation:

1. Search LeanGraphAI for `apps/frontend/src/assets/hero.png` and use it only if it is an appropriate product visual.
2. Search DocLens for a genuine product screenshot.
3. Copy only authentic visuals into `public/images/projects/leangraphai.png` and `public/images/projects/doclens.png` where available.
4. If either project lacks a suitable screenshot, mark it **MANUAL ASSET REQUIRED**. Do not fabricate, synthesize, use a remote CDN image, or point the build at a nonexistent path.

Code/data work must not silently create a broken image path. The project addition is not visually complete until each asset gate is satisfied.

A missing authentic screenshot must not block safe non-visual implementation. Project data, case-study data, routes, filtering, numbering, and tests may still be implemented when their facts are verified. Only visual card completion remains pending; no broken or fake image path may be introduced.

## 8. New Project Ordering

Preferred final order:

```text
01 LeanGraphAI
02 DocLens
03 Three-Way Match Engine
04 TraceGraph
05 Rabbit
06 Pipeline Builder
07 AI Quick Blog
08 Quick Chat
09 GIPHY
10 Netflix GPT
11 OCHI
12 Obys
13 Sundown
14 Lazarev
```

Implementation must search for all current count/order assumptions in `page.tsx`, data tests, grid tests, modal tests, route tests, sitemap tests, E2E project arrays, image arrays, and selectors. The source array should become the single ordering authority; duplicated literal counts should be replaced with derived assertions where safe. Both new projects must appear in AI filtering and in Backend/Full Stack only if their verified architecture supports those categories.

## 9. Project Image Strategy

Local authentic assets are mandatory for all project cards. Preferred targets are:

```text
public/images/projects/leangraphai.png
public/images/projects/doclens.png
```

LeanGraphAI’s candidate `apps/frontend/src/assets/hero.png` must be inspected for suitability. DocLens requires a real product screenshot from its repository or the user. If absent, implementation must record **MANUAL ASSET REQUIRED** and avoid a broken or invented asset.

## 10. Change 5 — Engineering Labs

The current Labs section overlaps with Selected Work because Pipeline Builder appears in both and the generic cards weaken the engineering narrative. The target remains:

```text
ENGINEERING LABS
How I practice
under constraints.
```

Supporting copy:

```text
Focused builds for architecture, APIs, reliability and machine-coding practice—small enough to isolate one engineering problem, deep enough to expose the trade-offs.
```

Before selecting cards, search the current workspace and linked repositories for real evidence. Webhook Delivery Service, Expense Service, AI Video Collaboration, or any other replacement Lab may be used only when actual local/repository evidence exists. If a candidate is not verified, retain only verified existing Labs and improve the section copy/selection. Do not fabricate project experience. Maximum three cards. Pipeline Builder should not be duplicated unless there is a deliberate, documented reason. The section should complement Selected Work rather than become a second project gallery.

## 11. Change 6 — LeetCode / Contact

Set `siteConfig.leetcode` to:

```text
https://leetcode.com/u/AkshayChavan/
```

Search and update every stale `leetcode.com/akshayrchavan07` reference in visible Engineering Signals content, contact/social links, and tests. Add a safe external `LeetCode ↗` link near Email, Phone, LinkedIn, and GitHub using `target="_blank"` and `rel="noopener noreferrer"` consistent with neighboring links. JSON-LD `sameAs` should continue consuming `siteConfig.leetcode`. Do not change the unverified `150+` count.

## 12. Change 7 — Remove View 404

Remove the public footer `View 404` link unconditionally. Inspect `src/app/not-found.tsx` and its tests. Delete the custom not-found page only if default Next.js not-found behavior remains correct; otherwise replace it with a minimal generic 404. Invalid routes must continue returning/displaying proper 404 behavior. Update tests to assert the footer link is absent and invalid routing remains correct.

## 13. Production Site URL

Change only centralized `siteConfig.url` from:

```text
https://example.com
```

to:

```text
https://akshay-chavan-portfolio.vercel.app
```

Trace that value through `metadataBase`, canonical metadata, JSON-LD, sitemap, robots, and OpenGraph behavior. Do not duplicate the origin in other files.

## 14. Intro / Positioning Copy

Search for stale copy such as “from AI startup velocity at SuperAGI to enterprise-grade delivery at Maybank”. If it omits the new experience, make the smallest natural update mentioning PlotPix. Do not rewrite the About section or alter the `2.5+ years` claim unless independently supported by the timeline.

Update contact positioning to:

```text
Open to Full Stack, Backend and GenAI engineering roles at early-stage startups, YC companies, AI startups and product teams where execution quality matters.
```

Keep Full Stack and Backend primary; do not make the site AI-only.

## 15. Exact File Change Matrix

| File | Change required | Reason | Risk | Tests protecting it |
|---|---|---|---|---|
| `src/config/site.ts` | LeetCode URL, production URL, review title/links | Centralized metadata/social source | Low/Medium | reference/performance tests, E2E |
| `src/data/skills.ts` | Six → eight normalized groups | Skills source of truth | Medium | `skills.test.ts`, Playwright |
| `src/data/experience.ts` | Add TerraByte first | Experience source of truth | Low/Medium | E2E experience test |
| `src/data/projects.ts` | Add two verified projects and case studies; reorder | Cards/routes/sitemap derive from it | High | project, grid, modal, routing tests |
| `src/app/page.tsx` | Minimal safe injection updates for hero, skills, labs, social/footer content if required | Reference boundary has hardcoded markup | High | reference/performance and E2E |
| `src/app/not-found.tsx` | Remove or minimize only after route test inspection | Remove showcase 404 | Medium | E2E invalid route |
| `src/app/reference.css` | Only if eight-card layout demonstrably requires it | Preserve readable responsive grid | Medium | visual/E2E overflow checks |
| `tests/unit/**` | Update/add focused expectations | Protect intended new data | Low | test suite |
| `tests/e2e/portfolio.spec.ts` | Update counts/order/assets/social/404 expectations | Protect browser behavior | Medium | Playwright |
| `public/images/projects/*` | Add only authentic screenshots | Required by project cards | Medium | image assertions |

Expected no-touch files unless evidence proves otherwise: `akshay-engineering-portfolio-final-responsive-fixed.html`, `public/reference-runtime.js`, `src/components/smooth-scroll-provider.tsx`, `src/components/custom-cursor.tsx`, `src/components/emailjs-contact-bridge.tsx`, `src/components/project-case-study-modal.tsx`, `src/components/project-grid.tsx`, `src/components/command-palette.tsx`, package files, dependency lockfiles, migration scripts, and unrelated CSS.

## 16. Protected Files / No-Touch List

The following files must remain untouched unless a hard technical blocker is proven and reported before implementation: `package.json`, `package-lock.json`, `akshay-engineering-portfolio-final-responsive-fixed.html`, and `public/reference-runtime.js`. The reference HTML and runtime are protected. No silent plan to edit the reference HTML exists. If one requested string has no injection path, implementation must pause and flag the exact replacement for review.

The scrolling system, modal, contact bridge, theme, cursor, command palette, routes, CSS architecture, fonts, assets, migration scripts, and unrelated tests are protected from refactoring.

## 17. Test Impact Matrix

| Requested change | Existing tests | Required update | New assertion |
|---|---|---|---|
| Hero | homepage E2E/reference assertions | target role text | no stale visible role line |
| Skills | `skills.test.ts`, reference/performance, E2E | eight groups and new terms | GenAI group and no duplicates |
| TerraByte | E2E experience test | count 3 → 4 and order | exact newest item |
| Projects | `projects.test.ts`, grid, routing, modal | count/order/assets | both slugs, categories, case studies |
| AI filter | project grid/E2E | expected filtered cards | both new projects visible |
| Routes/sitemap | routing tests/E2E | new static routes | both routes and sitemap entries |
| LeetCode | reference/performance/E2E where applicable | URL and link | stale URL absent |
| Contact links | E2E social/link checks | added LeetCode | safe target/rel |
| 404 | E2E invalid route | remove footer showcase | invalid route still 404 |
| URL/metadata | metadata/sitemap tests if present | production origin | no `example.com` |
| Labs | homepage/E2E content checks | updated section text/cards | no unverified/fabricated lab |

Tests must be updated rather than weakened. Project and image counts should derive from data where practical.

## 18. Regression Risk Analysis

| Subsystem | Risk | Mitigation |
|---|---|---|
| Hero | Low/Medium | One scoped replacement; preserve markup/CSS |
| Skills | High | Inspect grid/injection first; test eight groups at all breakpoints |
| Experience | Medium | Prepend one typed item; preserve tag logic |
| Projects | High | Use existing model, authentic assets, derived routes/counts |
| Numbering | Medium | Source array remains authority; update transformation tests |
| Filters | Medium | Categories drive existing filter mechanism; test AI/Backend/Full Stack |
| Case studies | Medium | Reuse shared schema/modal/routes; test both new slugs |
| Images | High | Asset gate before finalizing paths; no invented images |
| Labs | Medium | Evidence-first card selection; maximum three |
| Contact links | Low | Config-driven URL and safe link attributes |
| 404 | Medium | Test real invalid route status before/after |
| SEO | Medium | Change centralized URL only; inspect all consumers |

## 19. Responsive / Visual Safety Plan

- Keep existing typography, tokens, breakpoints, and card language.
- Verify eight capability cards at desktop, tablet, and mobile widths without shrinking text below readable sizes.
- Let skill pills wrap inside cards; never create fixed-width horizontal rows.
- Verify 14 project cards preserve the existing featured/card hierarchy and numbering.
- Verify TerraByte’s longer copy wraps within the existing experience card.
- Verify long AI descriptions and technology lists wrap without overflow.
- Verify contact/social links wrap naturally after adding LeetCode.
- Check `document.documentElement.scrollWidth - innerWidth` at desktop, tablet, and mobile widths.
- Confirm no changes to fonts, spacing tokens, background, theme, cursor, motion, or modal styling unless a targeted content-fit issue is proven.

## 20. Behavioral Invariants

Implementation must preserve:

- smooth scrolling and native-scroll fallback;
- reduced-motion behavior;
- custom cursor;
- theme behavior;
- command palette;
- navigation and mobile menu;
- hash navigation;
- project filters;
- shared case-study modal;
- modal scroll locking and focus restoration;
- contact validation, honeypot, and EmailJS;
- reference runtime and reference parity;
- project route architecture;
- sitemap, robots, OpenGraph, and JSON-LD generation;
- accessibility semantics and keyboard behavior.

## 21. Implementation Order

1. Recheck `git status --short` and preserve existing changes.
2. Verify source surfaces and inspect external repositories without cloning over the workspace.
3. Verify authentic LeanGraphAI/DocLens assets; record manual asset requirements.
4. Update centralized config.
5. Update skills, experience, and project data/case studies.
6. Make minimal `page.tsx` injection adjustments for content with no existing data path.
7. Make the smallest CSS adjustment only if the existing grid cannot safely support eight groups.
8. Add authentic local assets only.
9. Update and add focused tests.
10. Run static quality checks, build, and E2E when tooling exists.
11. Perform targeted runtime checks at desktop, tablet, and mobile sizes.
12. Review the complete diff, reference HTML hash, package files, generated files, secrets, and Git status.

## 22. Validation Plan

Run when tooling is available:

```text
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
git diff --check
git status --short
git diff --stat
git diff
```

Manual/runtime checks must cover desktop, tablet, mobile, filters, modal, routes, contact section, skills, experience, Labs, LeetCode link, invalid route, asset delivery, and horizontal overflow. If npm remains unavailable, static search, TypeScript/data inspection, Git diff review, and test-source review remain possible, but runtime/build claims must not be made.

## 23. Rollback Safety

The eventual implementation should remain one coherent, reviewable change. No commit is created during planning. Before any commit:

- review the complete diff;
- exclude generated files and artifacts;
- confirm package files are unchanged unless explicitly required;
- compare the protected reference HTML hash/change state;
- confirm no secrets are included;
- confirm only intended source, test, and authentic asset files changed.

## 24. Definition of Done

- [ ] Hero role updated exactly.
- [ ] Eight skill groups implemented.
- [ ] GenAI skills visible and normalized.
- [ ] TerraByte is newest experience.
- [ ] Four experiences render in the required order.
- [ ] LeanGraphAI added with verified data.
- [ ] DocLens added with verified data.
- [ ] Fourteen projects render.
- [ ] Project numbering and ordering are correct.
- [ ] AI, Backend, and Full Stack filters work.
- [ ] Both case studies open in the shared modal.
- [ ] Both static project routes work.
- [ ] Sitemap includes eligible project routes.
- [ ] Authentic local project images are used, or manual asset requirements are explicitly resolved.
- [ ] Labs are improved without duplication or fabrication.
- [ ] LeetCode URL is corrected everywhere.
- [ ] LeetCode contact link is added safely.
- [ ] Stale LeetCode URL is absent.
- [ ] Public `View 404` link is removed.
- [ ] Custom showcase 404 is removed or minimized safely.
- [ ] Invalid routes still return/display 404 behavior.
- [ ] Production site URL is updated centrally.
- [ ] Intro and contact positioning copy are accurate.
- [ ] No reference HTML regression occurs.
- [ ] No runtime behavior regression occurs.
- [ ] EmailJS and contact behavior remain unchanged.
- [ ] Responsive and accessibility behavior remain intact.
- [ ] Tests are updated rather than weakened.
- [ ] Format, lint, typecheck, unit, build, and E2E gates pass when tooling is available.
- [ ] Complete diff and Git state are reviewed.

## 25. Final Safety Assessment

### Files expected to change

Expected implementation files are approximately 8–15 files, depending on whether a safe `page.tsx` injection path already exists and whether authentic project screenshots are supplied:

- `src/config/site.ts`
- `src/data/skills.ts`
- `src/data/experience.ts`
- `src/data/projects.ts`
- `src/app/page.tsx` only where required by existing injection surfaces
- `src/app/not-found.tsx` only after route behavior is verified
- possibly `src/app/reference.css` for the eight-card grid
- affected unit/E2E tests
- authentic project image files only

### Files expected to remain untouched

`akshay-engineering-portfolio-final-responsive-fixed.html`, `public/reference-runtime.js`, scrolling, cursor, theme, command palette, EmailJS, modal components, project-grid component, package files, lockfile, migration scripts, and unrelated assets/tests.

### Highest-risk changes

1. Expanding skills from six to eight groups.
2. Adding two projects and corresponding authentic images.
3. Maintaining reference-HTML project card transformation and numbering.
4. Removing the showcase 404 without weakening invalid-route behavior.

### How each risk is contained

- inspect injection selectors before editing;
- keep TypeScript data as the source of truth;
- use existing project schema and shared modal/routes;
- derive counts where safe;
- require authentic local assets;
- update focused tests;
- validate all responsive widths and overflow;
- review the protected reference HTML hash and complete diff.

### Manual inputs still needed

- authentic LeanGraphAI screenshot if `apps/frontend/src/assets/hero.png` is unsuitable or unavailable;
- authentic DocLens screenshot if the repository has no suitable product visual;
- repository access for factual verification when external network is unavailable;
- runtime tooling for build/E2E validation.

### Architectural conclusion

The seven changes can proceed without architectural refactoring. The implementation is **SAFE TO IMPLEMENT** once the project facts and authentic image assets are verified. If either project lacks a legitimate local screenshot, that asset must be supplied before the visual/project-card portion is considered complete.
