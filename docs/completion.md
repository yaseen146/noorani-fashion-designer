# Core development review

The status describes the remaining acceptance step for each group. Automated checks use local builds, fixtures and simulated input. Approval requires real content and device review.

| Functional requirements                                               | Status                                                      | Evidence or dependency                                                                                          |
| --------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| FR-01–07 navigation, transitions, language and preference             | Implemented and tested                                      | Shell and experience suites cover keyboard menu, focus, back/forward, anchors and optional language suggestion. |
| FR-08–12 filtering, viewer, navigation and design enquiry             | Implemented and tested                                      | Filtered IDs, arrows, synthetic swipes, Escape, focus and message links in preview.                             |
| FR-13–16 contact actions and service enquiry                          | Implemented and tested                                      | Shared call and WhatsApp links, all 30 services, explicit handoff. Verify dialler and app on phones.            |
| FR-17–18 directions and map, FR-20 Instagram, FR-24–25 review links   | Pending external integration                                | Supply and verify destinations. Instagram remains optional.                                                     |
| FR-19 regular hours, FR-22 pricing enquiry                            | Implemented and tested                                      | Friday and time boundaries, service quote links and accordion.                                                  |
| FR-21 prices, FR-23 reviews, FR-26 FAQ                                | Pending approved business content                           | Prices remain null. Test-only reviews and preview FAQ demonstrate controls.                                     |
| FR-27–32 reveals, parallax, tilt, hero, micro-interactions and fabric | Implemented but awaiting visual or physical-device approval | Motion preferences, GPU fallback and route cleanup checked. Review animation pacing and FPS on hardware.        |
| FR-33 actual and model switch                                         | Pending photography                                         | Fixture tests verify gating and disclosure. Review each pair.                                                   |
| Additional smart enquiry and FAQ search                               | Implemented and tested                                      | Validation, Unicode encoding, search, filters and clear action. Approved answers outstanding.                   |
| Aggregate analytics                                                   | Pending external integration                                | Provider, consent assessment and events pending. Never collect message content.                                 |

| Non-functional requirements                                                                              | Status                                                      | Evidence or dependency                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-01–02 identity, 04 motion, 06 smoothness, 11–13 device compatibility, 21–22 readability and keyboard | Implemented but awaiting visual or physical-device approval | Token and focus review, browser matrix, keyboard, menu and dialog checks. Test screen readers, zoom, native Safari and physical touch.                                      |
| NFR-03 photography, 07–08 optimization and priority, 23 alternative text                                 | Pending photography                                         | Sharp derivatives, responsive sources and validated locale keys need real images and visual review.                                                                         |
| NFR-05 performance, 18–20 crawl and social URLs, 25 HTTPS, 28 error responses                            | Pending production deployment or verification               | Measure LCP with approved media. Check canonical, alternates, sitemap, social image previews and 404 status on host.                                                        |
| NFR-09–10 splitting and fallback, 14 reflow, 15–17 metadata and local facts, 24 reduced motion           | Implemented and tested                                      | Static and hydrated output, route chunks, factual LocalBusiness schema and optional effects.                                                                                |
| NFR-26–27 privacy and link safety, 29–34 fallback and maintainability                                    | Implemented and tested                                      | No submission storage. Encoded enquiries, typed modules, central data and assets, separate locales, documented builds. Review privacy copy and any new links before launch. |

## Acceptance notes

Review all copy with native speakers and the owner, including the founder spelling and the four-step process. Keep noindex and crawler blocking in place. Missing information must be resolved before the separate release review.

## Review evidence

- Playwright checks 24 content URLs and three error documents at 320, 360, 390, 768, 1024, 1440 and 1920 CSS pixels. The tests check document overflow, language and sharing metadata. Tests wait for the route component because the navigation shell can hydrate first. The scroll listener lives in the shell to capture early input.
- Ivory against noir measures 17.38:1, ivory against charcoal 11.32:1 and champagne against noir 8.05:1. Champagne against ivory measures 2.16:1. Keep that combination decorative. Active navigation and focus indicators use stronger contrasts. Check overlays again with photography.
- The form validates locally, announces errors and focuses the first invalid field. Browser tests intercept the WhatsApp handoff. Language and intro preferences are the only application storage. A tracked-file and source review found no original photographs, credential files or client debug logging. No external analytics requests were added.
- An Edge GPU check observed the dynamic canvas, suspended rendering after scrolling and removal after simulated context loss. The hidden-hero test uses a probe spy. Test real drivers, tab suspension and battery impact again on target hardware.

## Local measurements

Three fresh Edge contexts against Vite preview on Windows, production HTML, no scrolling or throttling. Sum gzip sizes of JS resources observed 350 ms after the language storage signal. This is a local resource comparison, not a field performance or Core Web Vitals assessment.

| Metric                             | Previous | Current |
| ---------------------------------- | -------: | ------: |
| Main JS, decimal KB gzip           |    115.9 |   117.9 |
| Early homepage JS, decimal KB gzip |    168.1 |   124.3 |
| Deferred fabric, decimal KB gzip   |    253.6 |   253.6 |
| Median first contentful paint, ms  |      104 |     100 |
| Median load event end, ms          |    132.2 |   136.7 |

Early JS fell 26.1%. The previous 46.3 KB scroll module accounted for most of the previous increase. It now loads on scroll. The modest main increase includes localized content and metadata. All locale resources stay available for immediate switching and fallback. Font files use self-hosted Latin and Devanagari subsets with swap. Motion stays in the separate Gallery route. Vite still warns about the 945 KB minified fabric module. Splitting its co-required renderer into more files would leave its combined transfer cost. Keep it optional and measure on target hardware before release.

The design preview passed 17 checks per engine in Playwright Chromium, Firefox and WebKit on Windows. These runs used emulated viewport sizes and synthetic gestures. Localized error responses were verified only on the local preview server. No formal accessibility certification, native Safari or physical-device validation is implied.
