# Goflag changelog

All notable changes to this project will be documented in this file. See [Conventional Commits](https://www.conventionalcommits.org/) for commit guidelines.

## [0.2.21](https://github.com/tancredesimonin/goflag/compare/v0.2.20...v0.2.21) (2026-11-17)


### Bug Fixes

* **deps:** update dependencies ([0fc6ad2](https://github.com/tancredesimonin/goflag/commit/0fc6ad2db0c502e56eff2c9e424d13db8c8aab79))

## [0.2.20](https://github.com/tancredesimonin/goflag/compare/v0.2.19...v0.2.20) (2026-11-08)


### Features

* **cli:** parseHeaderArg is exported, so --header's rules have one home ([81f8ce9](https://github.com/tancredesimonin/goflag/commit/81f8ce93273927c499440aff8590c3c5237a0113))

## [0.2.19](https://github.com/tancredesimonin/goflag/compare/v0.2.18...v0.2.19) (2026-11-08)


### Features

* **cli:** sitemaps are read as a stream, and the caps follow the protocol ([b38ddb0](https://github.com/tancredesimonin/goflag/commit/b38ddb0337a5f9d4aeb6cb170faae2864b6bb512))
* **cli:** the findings render as JUnit XML for a CI's test widget ([1d2608e](https://github.com/tancredesimonin/goflag/commit/1d2608ebca8ee0c32db3e4f095ab5a6eb8035bf5))


### Documentation

* **plan:** structural coverage measured past 4,451 pages ([53298a8](https://github.com/tancredesimonin/goflag/commit/53298a809f25b592648920eeca750ac36dfd3c29))

## [0.2.18](https://github.com/tancredesimonin/goflag/compare/v0.2.17...v0.2.18) (2026-11-04)


### Features

* **cli:** a protected preview can be audited, its header sent to its origin only ([45fea95](https://github.com/tancredesimonin/goflag/commit/45fea955d2f3df83b0d2e854240645e04d4fb3c1))
* **cli:** the baseline comparison and the rule catalogue are exported ([0a37136](https://github.com/tancredesimonin/goflag/commit/0a37136dfc5275ca89a95024f52e16c1b1e32400))
* **cli:** the report renders as a self-contained HTML file ([d383837](https://github.com/tancredesimonin/goflag/commit/d383837d5158a15c484ff2abc9745e336b12b80e))


### Bug Fixes

* **cli:** Chromium carries --header on every same-origin hop, through the DevTools protocol ([91800b3](https://github.com/tancredesimonin/goflag/commit/91800b30f6cecca860dd2d7141a586c3f0cd5491))

## [0.2.17](https://github.com/tancredesimonin/goflag/compare/v0.2.16...v0.2.17) (2026-11-02)


### Features

* **cli:** an operator can say whether a target belongs in an index ([1bd292c](https://github.com/tancredesimonin/goflag/commit/1bd292c4b41c2cdc5088185ecfc46633282133f0))

## [0.2.16](https://github.com/tancredesimonin/goflag/compare/v0.2.15...v0.2.16) (2026-10-25)


### Features

* **cli:** a robots.txt that keeps AI answer engines out is a warning, not a question ([207b1b4](https://github.com/tancredesimonin/goflag/commit/207b1b43ece4fcc4a5259089d4dba0812e570980))
* **cli:** a robots.txt that keeps an AI answer engine's search crawler out is asked about ([35242e0](https://github.com/tancredesimonin/goflag/commit/35242e08bd1b058e5d49b6f9268ac1e80e74c65a))


### Bug Fixes

* **cli:** a robots.txt decision names the agent that chose its group ([faee9ec](https://github.com/tancredesimonin/goflag/commit/faee9ecee43582b08d49f0182fb4657697d6ee2a))
* **cli:** robots.blocks-site is silent on a Googlebot allowlist and names the agents let in ([5bcb156](https://github.com/tancredesimonin/goflag/commit/5bcb156ce96292f72e1ed1eebd1839bd58566d79))
* **cli:** the robots rules decide for the agent their sources document, not for `*` ([cae495e](https://github.com/tancredesimonin/goflag/commit/cae495e784c10d1cdae77c3462ec753833205d66))

## [0.2.15](https://github.com/tancredesimonin/goflag/compare/v0.2.14...v0.2.15) (2026-10-24)


### Bug Fixes

* **deps:** update dependencies ([9e84198](https://github.com/tancredesimonin/goflag/commit/9e8419840e5ea0fa09070bfe1a1ea573b2ff3dc8))


### Performance

* **cli:** a link to a page the crawl just fetched is not probed again ([f0f8e4b](https://github.com/tancredesimonin/goflag/commit/f0f8e4b5b7b0abd48f94f0eea83cc6d16fb10627))
* **cli:** the crawl starts a page when a request finishes, not when its batch does ([c303ad4](https://github.com/tancredesimonin/goflag/commit/c303ad4a552251b78dd7be6ab048f764583efb88))
* **cli:** the link scan reads the pages the crawl already parsed ([161b22b](https://github.com/tancredesimonin/goflag/commit/161b22bb10b3c41ee8b3e6feec522c9a4beb4392))


### Refactor

* **cli:** canonicaliseUrl has a module of its own ([3e5d82e](https://github.com/tancredesimonin/goflag/commit/3e5d82e73f298bcabb92e707634a7b3013652ba3))


### Documentation

* **cli:** the link audit's header says what the scan and the check are handed ([1ed7d43](https://github.com/tancredesimonin/goflag/commit/1ed7d43270a17948b51b8ea6fd100cfd6dfa5108))

## [0.2.14](https://github.com/tancredesimonin/goflag/compare/v0.2.13...v0.2.14) (2026-10-07)


### Features

* **cli:** a served llms.txt is read, and what it lists must answer and be fetchable ([4d73703](https://github.com/tancredesimonin/goflag/commit/4d737039c82b1d95109506ec2c9dc8d11a5cfb48))
* **cli:** the origin is asked for a path it cannot have, and must answer 404 ([9f4da6f](https://github.com/tancredesimonin/goflag/commit/9f4da6fd8e2b0e2bf7c3ba3242b1c190c30ae42f))


### Bug Fixes

* **cli:** http.not-found's remedy guards the locale wherever it is read ([db9e5a5](https://github.com/tancredesimonin/goflag/commit/db9e5a5e38ba4e79ed83c97dfddf022224dcf149))
* **cli:** max-image-preview: none is not a noindex ([6422925](https://github.com/tancredesimonin/goflag/commit/64229258cb646d39e427c8b8863435937075a2a9))
* **cli:** sitemap.orphans counts only the pages a sitemap should list ([8b030e3](https://github.com/tancredesimonin/goflag/commit/8b030e309258d7145c8bd16cff47faa088b21b31))
* **cli:** sitemap.orphans stands back from sitemaps it did not read ([78d96c7](https://github.com/tancredesimonin/goflag/commit/78d96c79e10e5558286dce3cfad2224a7a3f45aa))
* **cli:** the sitemap rules read what pages and listed URLs actually say ([47f94e8](https://github.com/tancredesimonin/goflag/commit/47f94e811d316b33516139171e1ff462b80f0583))


### Documentation

* AGENTS.md and the source catalogue agree with the pipeline ([130c292](https://github.com/tancredesimonin/goflag/commit/130c29256556896bf430d71fcbdac3434a9f69a2))
* the pages say what the sitemap rules now read ([b3184e9](https://github.com/tancredesimonin/goflag/commit/b3184e90907931f06d02edad6a7b733226c4b293))

## [0.2.13](https://github.com/tancredesimonin/goflag/compare/v0.2.12...v0.2.13) (2026-08-23)


### Features

* **cli:** the preview folds its routes into a tree ([eae780f](https://github.com/tancredesimonin/goflag/commit/eae780fdabae7049f2ca93a5e679c05ee3cb44d5))
* **cli:** the README quotes the renderer instead of a typist ([d384293](https://github.com/tancredesimonin/goflag/commit/d384293702df4554076a0c345004b65027893012))
* **website:** the docs can show a terminal, and two pages do ([ca89ca2](https://github.com/tancredesimonin/goflag/commit/ca89ca2e31f7f9975db1b00f80cc3a08d047bdfb))
* **website:** the fingerprint has a card, with the ids computed ([bae4baa](https://github.com/tancredesimonin/goflag/commit/bae4baa5a8fe7c727931885fe24622beb3a98922))
* **website:** the preview page has a preview ([847dc4e](https://github.com/tancredesimonin/goflag/commit/847dc4ec951f039f82de4a2f103c2fcad7670bef))
* **website:** the terminal panels render generated transcripts ([1dab1a0](https://github.com/tancredesimonin/goflag/commit/1dab1a03221f88e501d01b2a63addac9eb372301))


### Documentation

* the surfaces say what is true, and the plan says what happened ([0833c9f](https://github.com/tancredesimonin/goflag/commit/0833c9f2c1286326d0b402b2094ac4074f7c0791))

## [0.2.12](https://github.com/tancredesimonin/goflag/compare/v0.2.11...v0.2.12) (2026-08-16)


### Features

* **cli:** a JPEG says its size too, and the probe reads it ([30c6ef8](https://github.com/tancredesimonin/goflag/commit/30c6ef8760f5f63751345d1cc67e28894acd32f6))
* **cli:** og.image.alt.caption — the second site earned it ([1a6e788](https://github.com/tancredesimonin/goflag/commit/1a6e788289c7be4f415c1b60c6bc8b81451de0e6))
* **cli:** the declared size of a preview image meets the real one ([062ba35](https://github.com/tancredesimonin/goflag/commit/062ba3583fb7d44cddf016273167a2ae2ad59ff5))
* **cli:** the preview gains the locale axis and the hydration delta ([a2632ce](https://github.com/tancredesimonin/goflag/commit/a2632ceeb3c522d5a9b303236fef3cc22174fa6d))
* **cli:** the preview shows what the catalogue cannot judge ([24c1d3c](https://github.com/tancredesimonin/goflag/commit/24c1d3c2543b77ddd073c13ad3cd38b154ad403f))


### Bug Fixes

* **cli:** --report is written on the run that captures a baseline ([50f9583](https://github.com/tancredesimonin/goflag/commit/50f9583e888ee73310cc1ef41d367d4d002b4e0c))
* **cli:** --summary is refused in baseline mode rather than swallowed ([4a377d4](https://github.com/tancredesimonin/goflag/commit/4a377d40e2f046399779fea3a807a51e5e994dd2))
* **cli:** a deeply nested JSON-LD block no longer costs the audit the page ([5cfb0e4](https://github.com/tancredesimonin/goflag/commit/5cfb0e40e7248729c9f1022c23a529296f15e8e6))
* **cli:** a JSON report piped to another process arrives whole ([b5ff798](https://github.com/tancredesimonin/goflag/commit/b5ff79830e5ee440881220169dec22b8e40101bf))
* **cli:** the preview survives a hostile page and refuses what it would ignore ([61b17c8](https://github.com/tancredesimonin/goflag/commit/61b17c87f492e87441d531d724c5e0c1876a0dc8))
* **release:** a release is decided on the package that moved ([7cb9dac](https://github.com/tancredesimonin/goflag/commit/7cb9dac7c4e7d601b769670ccbdffb118efeff40))
* the README's version pins are held against the manifest ([ecbe0f7](https://github.com/tancredesimonin/goflag/commit/ecbe0f75e7a14db87db7a615f8882ba18654e75a))

## [0.2.11](https://github.com/tancredesimonin/goflag/compare/v0.2.10...v0.2.11) (2026-08-16)


### Features

* **cli:** keep the sitemap document tree, and judge what it makes judgeable ([92fb93e](https://github.com/tancredesimonin/goflag/commit/92fb93ee258c3f67ddb2bbed66b3ec7b9a09252b))
* **cli:** let a site be asked a question, not only told a verdict ([2a7cf21](https://github.com/tancredesimonin/goflag/commit/2a7cf21e762da94b795a322e35e8be698011b585))
* **cli:** source hreflang.missing, and say why the other one cannot be ([2c0669f](https://github.com/tancredesimonin/goflag/commit/2c0669faa4996ffd88efbc5f79a735c3a4769c8a))
* **cli:** split the sitemap mismatch into the half Google backs and the half it does not ([3b0d2fa](https://github.com/tancredesimonin/goflag/commit/3b0d2fa4d2030eec45fc2ec0fba2e605dc2bd88a))


### Bug Fixes

* **cli:** stop reading `/doc/` as a locale, and prove the tree off the wire ([cf1bf0c](https://github.com/tancredesimonin/goflag/commit/cf1bf0cf0da7af3475aab81939fba890aba7306e))

## [0.2.10](https://github.com/tancredesimonin/goflag/compare/v0.2.9...v0.2.10) (2026-08-15)


### Features

* **cli:** find the contradictions no single artefact shows ([e765bf3](https://github.com/tancredesimonin/goflag/commit/e765bf372f8ace9228df28dc1ae851177ebafc65))
* **cli:** judge the sitemap, and delete the fields that pretended to ([db66503](https://github.com/tancredesimonin/goflag/commit/db6650325af8961b6972ff3855e2517fbddcb8c9))
* **cli:** let a finding say how authoritative it is ([c46fb64](https://github.com/tancredesimonin/goflag/commit/c46fb649754c3ec2c76cff591121969819f67a11))
* **cli:** probe what the sitemap promises, without asking twice ([34c1713](https://github.com/tancredesimonin/goflag/commit/34c1713d1424358520a4b9dc53e7081201f512ae))
* **cli:** read robots.txt instead of scanning it ([22f2c62](https://github.com/tancredesimonin/goflag/commit/22f2c6218e0a82bef7195dbd48fd168d3321fae2))

## [0.2.9](https://github.com/tancredesimonin/goflag/compare/v0.2.8...v0.2.9) (2026-08-15)


### Features

* **cli:** ask the origin for the favicon nobody declares ([f7098e5](https://github.com/tancredesimonin/goflag/commit/f7098e53eba0ba7aef7fa2b222318a7fec7ef04e))
* **cli:** judge the file, not only the tag that points at it ([be09ac9](https://github.com/tancredesimonin/goflag/commit/be09ac9a915747e1b1de72d385e6b161837c3ab9))
* **cli:** judge the icons the extraction was already collecting ([338a473](https://github.com/tancredesimonin/goflag/commit/338a473f3cae475166d04c9423fdde37aca88b1a))
* **cli:** judge the og:image, not just its absence ([5ab8faa](https://github.com/tancredesimonin/goflag/commit/5ab8faa6077f4ec8bf176a18ab6eeecf143382db))


### Bug Fixes

* **cli:** politeness is owed to other people's servers, not to the origin ([b660bdb](https://github.com/tancredesimonin/goflag/commit/b660bdbbd5f8c5b05d6278e3bc9803c5d13660e0))

## [0.2.8](https://github.com/tancredesimonin/goflag/compare/v0.2.7...v0.2.8) (2026-08-13)


### Features

* **cli:** render the help and the parser from one flag table ([0d38ec6](https://github.com/tancredesimonin/goflag/commit/0d38ec6e4a78f06bf73edd46ffe343d3fcc82181))
* **i18n:** count the translations nothing vouches for ([273847a](https://github.com/tancredesimonin/goflag/commit/273847a319f3d22128a0d15c4d2cd731b5acecda))
* **i18n:** pair translations from reciprocal <head> alternates too ([9f9cc3a](https://github.com/tancredesimonin/goflag/commit/9f9cc3a8a15586ec3dbdefacf2e381d253e2a945))


### Bug Fixes

* **rules:** follow declared clusters in hreflang.sitemap-mismatch ([0f934f4](https://github.com/tancredesimonin/goflag/commit/0f934f4aaf6b567dd84d35eb2f73fa042abbd6ed))


### Documentation

* **cli:** document `goflag flags`, and guard the README's flag list ([7372ff0](https://github.com/tancredesimonin/goflag/commit/7372ff0c33fe55f077e651019b04fe7aa1a6817e))

## [0.2.7](https://github.com/tancredesimonin/goflag/compare/v0.2.5...v0.2.7) (2026-08-13)


### Features

* **cli:** goflag rules — the catalogue as data, not as a copy ([5e56afc](https://github.com/tancredesimonin/goflag/commit/5e56afc204ebfdd4c1433dcdb5905c530419b136))
* **cli:** let the sitemap say which URLs are the same page ([e9dda38](https://github.com/tancredesimonin/goflag/commit/e9dda380dc22f4c88f4c6ede9dda5cf245002b39))
* the site reads the rule catalogue instead of copying it ([e07c24d](https://github.com/tancredesimonin/goflag/commit/e07c24d4d8820a8b906406ea15b91e0b47dbde20))


### Bug Fixes

* **cli:** ask a second time before calling a page unreachable ([a972572](https://github.com/tancredesimonin/goflag/commit/a972572fa55b5aeaabf1ac86a069b13b06659315))
* **cli:** ask ICU whether a language tag exists, not a regex ([b3e6f8d](https://github.com/tancredesimonin/goflag/commit/b3e6f8d03c43fdfba251b44294ef40931ef71016))
* **cli:** say when a page was judged without the browser it needed ([cc03dbe](https://github.com/tancredesimonin/goflag/commit/cc03dbe087d9efad3e7aa1027055af15c51e5d54))


### Documentation

* correct what the documentation says the CLI does ([7bc8aeb](https://github.com/tancredesimonin/goflag/commit/7bc8aeb6510567482872ce1c273f837cd08bbf0a))

## [0.2.6](https://github.com/tancredesimonin/goflag/compare/v0.2.5...v0.2.6) (2026-08-12)


### Bug Fixes

* **cli:** ask a second time before calling a page unreachable ([a972572](https://github.com/tancredesimonin/goflag/commit/a972572fa55b5aeaabf1ac86a069b13b06659315))

## [0.2.5](https://github.com/tancredesimonin/goflag/compare/v0.2.4...v0.2.5) (2026-08-10)


### Bug Fixes

* **cli:** keep one copy of a document two URLs redirect onto ([445097d](https://github.com/tancredesimonin/goflag/commit/445097d99599b8d4b9ca2cf5484f4355803c15e6))

## [0.2.4](https://github.com/tancredesimonin/goflag/compare/v0.2.3...v0.2.4) (2026-08-10)


### Bug Fixes

* **cli:** report the pages the audit meant to reach and did not ([8d7c2da](https://github.com/tancredesimonin/goflag/commit/8d7c2dab1e930d8c0f10c06db709bc34752c10c6))

## [0.2.3](https://github.com/tancredesimonin/goflag/compare/v0.2.2...v0.2.3) (2026-08-09)


### Features

* **cli:** choose pages by the shape of the site, not by a cap ([dad2d78](https://github.com/tancredesimonin/goflag/commit/dad2d78b91643ececd529749f862010e939b6a4e))


### Bug Fixes

* **cli:** an unreachable sitemap is not a site without one ([39c9fb2](https://github.com/tancredesimonin/goflag/commit/39c9fb2f47b5e9542c45ef37931d223d5a730138))
* **cli:** leave the crawl room for pages the selection never named ([69d2130](https://github.com/tancredesimonin/goflag/commit/69d213087cdfe462c8bf705381e048b8fb3df2ec))

## [0.2.2](https://github.com/tancredesimonin/goflag/compare/v0.2.1...v0.2.2) (2026-08-09)


### Bug Fixes

* **cli:** create the directory a --baseline or --report path names ([3489c09](https://github.com/tancredesimonin/goflag/commit/3489c09604eec31099fbc6848fb4a0542062c701))

## [0.2.1](https://github.com/tancredesimonin/goflag/compare/v0.2.0...v0.2.1) (2026-08-08)


### Bug Fixes

* **i18n:** fold locale tags to one identity, as BCP 47 says they are ([7ec450f](https://github.com/tancredesimonin/goflag/commit/7ec450f60bb70cddfde5ab8954e20f42db7784ed))

## [0.2.0](https://github.com/tancredesimonin/goflag/compare/v0.1.4...v0.2.0) (2026-08-06)


### ⚠ BREAKING CHANGES

* **rules:** the exported `Rule` contract is entirely new. `check(ctx)` and `appliesTo` are gone, replaced by `evaluate(extraction)` returning a verdict, and `summary` is now `title`. Code importing the rule types from `@goflag/cli` must be updated; the CLI itself, its JSON report and its exit codes are unaffected.

### Features

* **cli:** add --conformance and --advisories ([027c973](https://github.com/tancredesimonin/goflag/commit/027c9730715ca3e3870aeb7c28c4dd7fe599dc72))
* **cli:** add --profile, a policy overlay over the rule set ([07a6d00](https://github.com/tancredesimonin/goflag/commit/07a6d00f75a17699781b044b9cecca43c34b4942))
* **rules:** add the versioned extraction model rules read instead of HTML ([ef3bdd8](https://github.com/tancredesimonin/goflag/commit/ef3bdd8f49d442748dcdffc2e14bcad653e54f13))
* **rules:** ground every rule in a cited source of truth ([c5c44e3](https://github.com/tancredesimonin/goflag/commit/c5c44e387657752148f874257d215d12eb94613a))
* **rules:** rebuild the engine on sourced descriptors ([155a0a1](https://github.com/tancredesimonin/goflag/commit/155a0a1863fb16e50d2f6a103c5e63df840514d2))
* **website:** draw the checks literally, tab installs per package manager, drop em-dashes ([264b4ea](https://github.com/tancredesimonin/goflag/commit/264b4ea1c738c10eae580a69e388d67147abb09f))
* **website:** make the hero a diagram of the audit, switchable per pass ([bb1b179](https://github.com/tancredesimonin/goflag/commit/bb1b179d51c0c068f3ddcd6dd533c4c502357b3a))
* **website:** make the landing scannable and stop underselling ([811d8b7](https://github.com/tancredesimonin/goflag/commit/811d8b7909da2d6a45ff3758f938d4454488f7dc))
* **website:** publish the landing page, documentation and changelog ([f1b330e](https://github.com/tancredesimonin/goflag/commit/f1b330e3eeaa414250461dea9dc51621b844c8b4))
* **website:** say everything once and let the hero cards show instead of tell ([f3e4de3](https://github.com/tancredesimonin/goflag/commit/f3e4de3937c492a2265cf7035caaf1a78630b193))
* **website:** split legal pages per document and refine the hero diagram ([38ee25f](https://github.com/tancredesimonin/goflag/commit/38ee25fcf8d57f270de1c8795989b6f9d16a32b4))


### Bug Fixes

* **ci:** give the website build the two things only CI withholds ([b868a05](https://github.com/tancredesimonin/goflag/commit/b868a05142c935bcb085df01730c2743b4fab2e1))
* **ci:** stop failing the source check on someone else's outage ([7b13113](https://github.com/tancredesimonin/goflag/commit/7b13113ee06347493e550114f6c5237186c65c86))
* **website:** clear the three high advisories the site brought in ([1f9595f](https://github.com/tancredesimonin/goflag/commit/1f9595fde6531ee0aec061a89f61672229cca6d3))


### Documentation

* document rigor, profiles and the two new report sections ([3eebd53](https://github.com/tancredesimonin/goflag/commit/3eebd53d2ebe9ef02c75b0bff57e3e2f8702c8f8))
* make the README a path from install to a gated pipeline ([54bfe54](https://github.com/tancredesimonin/goflag/commit/54bfe54dc43e02445831aae81d3743ecd1567a14))
* spec the sitemap/robots artefact layer and slot it as Phase G ([7eef112](https://github.com/tancredesimonin/goflag/commit/7eef112cbe4ea09ee290acc65a396cd5365aae87))

## [0.1.4](https://github.com/tancredesimonin/goflag/compare/v0.1.3...v0.1.4) (2026-08-04)


### Features

* **cli:** capture a baseline with the command that will judge it ([bfbebca](https://github.com/tancredesimonin/goflag/commit/bfbebcad009c33bcb78a7a2822eacb8883e84e52))


### Bug Fixes

* **ci:** release only when the published surface moved ([919b590](https://github.com/tancredesimonin/goflag/commit/919b59051a66c09ddef48a6b16f9534b0b9a8666))


### Documentation

* correct the README for the monorepo and the published name ([e50ce53](https://github.com/tancredesimonin/goflag/commit/e50ce53c85d6ebfcd44235439e6bcc85045e7207))
* **plan:** record how distribution actually shipped ([5315126](https://github.com/tancredesimonin/goflag/commit/5315126cbadc598c0f2f4042cf94b44a072f61a4))

## [0.1.3](https://github.com/tancredesimonin/goflag/compare/v0.1.2...v0.1.3) (2026-08-02)


### Bug Fixes

* **ci:** stop the tag pipeline dying on an override with no job left ([5fed36a](https://github.com/tancredesimonin/goflag/commit/5fed36a33f5053c622f2c115140f31e88f2d9e7d))
* **dist:** drop the ./ from bin, which npm 11 now deletes outright ([d285116](https://github.com/tancredesimonin/goflag/commit/d2851166a4e7171835872bb23cb12a2216f3b986))


### Documentation

* **og:** plan OG images as the remedy to a rule we already ship ([80348c4](https://github.com/tancredesimonin/goflag/commit/80348c4121cce737f94d7535cf93ac034c1a282f))
* refresh AGENTS.md for the monorepo and pnpm 11 ([6f77c79](https://github.com/tancredesimonin/goflag/commit/6f77c79cf086d4c96e1b3c868d6370b70f244651))

## [0.1.2](https://github.com/tancredesimonin/goflag/compare/v0.1.1...v0.1.2) (2026-08-02)


### Bug Fixes

* **ci:** stop tag pipelines dying on a cross-project include ([aeb1683](https://github.com/tancredesimonin/goflag/commit/aeb1683200e0d3e40999419d880f356eb8bb753a))

## [0.1.1](https://github.com/tancredesimonin/goflag/compare/v0.1.0...v0.1.1) (2026-08-02)


### Bug Fixes

* **ci:** keep playwright and its image in lockstep, and fail when they drift ([c637fa0](https://github.com/tancredesimonin/goflag/commit/c637fa039a8a196ba9bf045f4792a64a8aa14778))
* **ci:** stop the release guard inverting itself on a match ([d597fe5](https://github.com/tancredesimonin/goflag/commit/d597fe5334fdf1953e6252bc7dd863900e247696))
* **deps:** rebuild the lockfile under the release-age policy ([71cfe99](https://github.com/tancredesimonin/goflag/commit/71cfe99e14cc428a9efba702689bae23364c272e))


### Documentation

* **tools:** pin the deprecate command, and say why it is not a one-way door ([d1da97f](https://github.com/tancredesimonin/goflag/commit/d1da97f7d353e4f6b112ba61bd4705a3aa2ac0ab))

## 0.1.0 (2026-07-31)

First published version. Every entry above this one is generated from commit
history; this one is written by hand, because the history before it belongs to
a different tool. goflag began as a browser UI called headlint, and replaying
that changelog here would document a product that no longer exists.

Published as `@goflag/cli`; the command it installs is `goflag`. The bare
`goflag` package name is deliberately left unclaimed for now.

### What it does

- **Broken links** — crawls the site, dedupes targets globally so a footer link
  on 500 pages is probed once, and checks each with `HEAD`→`GET` fallback,
  redirect-chain and loop detection, soft-404 and anti-bot triage.
- **Missing translations** — builds a `route × locale` matrix seeded from the
  sitemap, and flags routes that exist in one locale and not another, hreflang
  reciprocity gaps, missing `x-default`, and invalid locale tags.
- **robots.txt policy** — flags a site that forbids crawling while its pages
  ask to be indexed. Both cannot hold, and robots.txt wins.
- **SEO metadata** — the `<head>` mistakes that cost traffic and are invisible
  in a browser: missing or oversized title and description, missing or relative
  canonical, missing `og:title` / `og:description` / `og:image`, missing
  viewport, contradictory robots directives.

### Running it

- `goflag <url>` audits a deployed site. `--start "pnpm start"` boots the app
  first and stops it afterwards, so a merge can be gated on the built output.
- `--regressions-only` with `--baseline` fails only on findings that are new,
  and `--max-debt` ratchets the known ones down. A gate that can never reach
  zero gets switched off, and a suppression file that reports green lies.
- `--json` and `--summary` produce the machine-readable report everything else
  is built on.

### Known limits

- Scope is Next.js App Router: diagnostics and fix snippets assume it.
- Translation gaps and hreflang reciprocity live outside the rule catalogue, so
  they carry no severity overlay of their own.
- No rule carries provenance metadata yet. Treat the length thresholds as the
  heuristics they are, not as specification.
