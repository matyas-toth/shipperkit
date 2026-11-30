# Changelog

## [1.0.1](https://github.com/matyas-toth/shipperkit/compare/v1.0.0...v1.0.1) (2026-11-30)


### Bug Fixes

* 32 post-1.0 polish, UX, performance, backend, and CLI fixes (pass 2) ([#116](https://github.com/matyas-toth/shipperkit/issues/116)) ([cb9273d](https://github.com/matyas-toth/shipperkit/commit/cb9273dbff9c296b757344140ba78d7c6eea488a))
* implement 31 post-1.0 UI, UX, and DX polish fixes ([#114](https://github.com/matyas-toth/shipperkit/issues/114)) ([8ad6b9d](https://github.com/matyas-toth/shipperkit/commit/8ad6b9dd3ffbc85d77f738628d12398893486b6c))

## [1.0.0](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.43...v1.0.0) (2026-11-28)


### Features

* **landing:** add a blog, comparison pages and an MDX changelog ([#110](https://github.com/matyas-toth/shipperkit/issues/110)) ([d24df3d](https://github.com/matyas-toth/shipperkit/commit/d24df3da8dd5bc8b3bda28fa68cac139de5195af))


### Bug Fixes

* stop blaming memory for builds Shipper stopped itself ([#112](https://github.com/matyas-toth/shipperkit/issues/112)) ([3bc9cef](https://github.com/matyas-toth/shipperkit/commit/3bc9cefb2a909c2f162092631b9d558442a54bcc))


### Miscellaneous Chores

* graduate to the stable 1.0.0 release line ([#113](https://github.com/matyas-toth/shipperkit/issues/113)) ([a78faed](https://github.com/matyas-toth/shipperkit/commit/a78faed96c32cdef8dedfe326dca448208693445))

## [1.0.0-rc.43](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.42...v1.0.0-rc.43) (2026-11-25)


### Features

* **landing:** new homepage with dithered imagery and interactive product tour ([#107](https://github.com/matyas-toth/shipperkit/issues/107)) ([efe8bdb](https://github.com/matyas-toth/shipperkit/commit/efe8bdb494c1929c61144c2b7f78c60ae83aae4e))


### Bug Fixes

* smooth the rough edges a first-time user hits before 1.0 ([#109](https://github.com/matyas-toth/shipperkit/issues/109)) ([0381ce9](https://github.com/matyas-toth/shipperkit/commit/0381ce91e5cee7435147ef002303e8521a9af33a))

## [1.0.0-rc.42](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.41...v1.0.0-rc.42) (2026-11-24)


### Features

* install on Debian 12/13 and Ubuntu 22.04, on x86-64 and ARM64 ([#104](https://github.com/matyas-toth/shipperkit/issues/104)) ([a88dc9c](https://github.com/matyas-toth/shipperkit/commit/a88dc9c4c1ee6d368f2ee4ff9e86d1bd402c70ac))

## [1.0.0-rc.41](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.40...v1.0.0-rc.41) (2026-11-23)


### Bug Fixes

* generate S3 access keys in library templates and move MinIO to Silo ([#102](https://github.com/matyas-toth/shipperkit/issues/102)) ([fecc671](https://github.com/matyas-toth/shipperkit/commit/fecc6710bf859d966798f587be05d8e93a8bebe4))
* ship service library template files as Compose configs ([#100](https://github.com/matyas-toth/shipperkit/issues/100)) ([59cb6bf](https://github.com/matyas-toth/shipperkit/commit/59cb6bfe1fd1980b670fcc1dc76e07023a855004))

## [1.0.0-rc.40](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.39...v1.0.0-rc.40) (2026-11-23)


### Bug Fixes

* say where a database answers in its deploy log ([#98](https://github.com/matyas-toth/shipperkit/issues/98)) ([b41bfd3](https://github.com/matyas-toth/shipperkit/commit/b41bfd375ce0d5ce5379164bb994360cf2a0df6c))

## [1.0.0-rc.39](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.38...v1.0.0-rc.39) (2026-11-22)


### Bug Fixes

* let a database with a public domain be redeployed and changed ([#96](https://github.com/matyas-toth/shipperkit/issues/96)) ([0d0f99c](https://github.com/matyas-toth/shipperkit/commit/0d0f99caaadcc81caf942d84cc02bdcd193e23d8))

## [1.0.0-rc.38](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.37...v1.0.0-rc.38) (2026-11-22)


### Bug Fixes

* make first deploys, image data and database domains work by default ([#94](https://github.com/matyas-toth/shipperkit/issues/94)) ([9d66d9d](https://github.com/matyas-toth/shipperkit/commit/9d66d9d481024f90063b5357cb3bde8619061103))

## [1.0.0-rc.37](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.36...v1.0.0-rc.37) (2026-11-21)


### Features

* one private network, plain database strings and public database domains ([#93](https://github.com/matyas-toth/shipperkit/issues/93)) ([a4531b9](https://github.com/matyas-toth/shipperkit/commit/a4531b93dd37f28947eb35f0755f93a35c5bda63))


### Bug Fixes

* let the telemetry dashboard write its Next.js cache ([#91](https://github.com/matyas-toth/shipperkit/issues/91)) ([e931881](https://github.com/matyas-toth/shipperkit/commit/e9318818f01d73897baf8376e18485a43c770cf8))

## [1.0.0-rc.36](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.35...v1.0.0-rc.36) (2026-11-21)


### Features

* anonymous usage reports and a telemetry dashboard ([#89](https://github.com/matyas-toth/shipperkit/issues/89)) ([5a7d05e](https://github.com/matyas-toth/shipperkit/commit/5a7d05e837098f638f6fea80f8d8b746b0ef7ab4))

## [1.0.0-rc.35](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.34...v1.0.0-rc.35) (2026-11-21)


### Features

* add Join Discord links to the landing page, docs, and dashboard ([#87](https://github.com/matyas-toth/shipperkit/issues/87)) ([ae9612c](https://github.com/matyas-toth/shipperkit/commit/ae9612caeff471e010beaea4a2893f4067f5784a))

## [1.0.0-rc.34](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.33...v1.0.0-rc.34) (2026-11-20)


### Features

* run managed MongoDB as a replica set and add database settings ([#85](https://github.com/matyas-toth/shipperkit/issues/85)) ([9ac3c62](https://github.com/matyas-toth/shipperkit/commit/9ac3c6264963f6d4d77ad79d26e92b8d61238f08))

## [1.0.0-rc.33](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.32...v1.0.0-rc.33) (2026-11-20)


### Bug Fixes

* iron out networking, diagnosis, domains and lifecycle bugs before 1.0 ([#83](https://github.com/matyas-toth/shipperkit/issues/83)) ([c3219eb](https://github.com/matyas-toth/shipperkit/commit/c3219eb4b8215f8c0267cf3d1343b0b0c5ac09d1))

## [1.0.0-rc.32](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.31...v1.0.0-rc.32) (2026-11-20)


### Bug Fixes

* give domainless apps their private hostnames on both sides of a connection ([#81](https://github.com/matyas-toth/shipperkit/issues/81)) ([ebfae99](https://github.com/matyas-toth/shipperkit/commit/ebfae99a181350dff49691e9db6047dc9f79a5e0))

## [1.0.0-rc.31](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.30...v1.0.0-rc.31) (2026-11-20)


### Bug Fixes

* polish 1.0 flows, navigation and copy ([#79](https://github.com/matyas-toth/shipperkit/issues/79)) ([e505ce0](https://github.com/matyas-toth/shipperkit/commit/e505ce04cbf90ee077bc6627ba4a82220a59fabc))

## [1.0.0-rc.30](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.29...v1.0.0-rc.30) (2026-11-18)


### Bug Fixes

* polish service headers, stopped state and diagnosis logs ([#76](https://github.com/matyas-toth/shipperkit/issues/76)) ([0810625](https://github.com/matyas-toth/shipperkit/commit/081062564e35f510daa17228d7e65d8732de5682))

## [1.0.0-rc.29](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.28...v1.0.0-rc.29) (2026-11-17)


### Features

* add host pulse and deployment diagnosis ([#74](https://github.com/matyas-toth/shipperkit/issues/74)) ([3070471](https://github.com/matyas-toth/shipperkit/commit/307047124e05e546ff719c01e040d70042925835))

## [1.0.0-rc.28](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.27...v1.0.0-rc.28) (2026-11-16)


### Features

* add the one-click Service Library ([#72](https://github.com/matyas-toth/shipperkit/issues/72)) ([f95b9b1](https://github.com/matyas-toth/shipperkit/commit/f95b9b1a6ed0a2d171168f4eed94ec2fb324f1bc))


### Bug Fixes

* harden permissions, recovery and CLI release workflows ([#71](https://github.com/matyas-toth/shipperkit/issues/71)) ([870b3e8](https://github.com/matyas-toth/shipperkit/commit/870b3e831dd5c7552abb8b17bc39e76085b9625c))
* honor application URL protocols and installer preview ([#73](https://github.com/matyas-toth/shipperkit/issues/73)) ([acc27e6](https://github.com/matyas-toth/shipperkit/commit/acc27e680d80dd1f5260d654af5f737f1006ded5))
* refine the landing install command bar ([#68](https://github.com/matyas-toth/shipperkit/issues/68)) ([0311fb9](https://github.com/matyas-toth/shipperkit/commit/0311fb9e637449fdd36cc8e1d501e596749eda8e))
* update the landing page title ([#70](https://github.com/matyas-toth/shipperkit/issues/70)) ([4ec2061](https://github.com/matyas-toth/shipperkit/commit/4ec20613a0f720a9060706233c78df6f3e3b291c))

## [1.0.0-rc.27](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.26...v1.0.0-rc.27) (2026-11-12)


### Features

* add Shipper documentation site ([#64](https://github.com/matyas-toth/shipperkit/issues/64)) ([ff2bc74](https://github.com/matyas-toth/shipperkit/commit/ff2bc746f299a0017e082a85a593ecd4560e120e))
* add the Shipper CLI ([#65](https://github.com/matyas-toth/shipperkit/issues/65)) ([0d2d4b0](https://github.com/matyas-toth/shipperkit/commit/0d2d4b08c2053aa4427f770a0537d6d7f2384999))


### Bug Fixes

* expand landing footer docs links ([#67](https://github.com/matyas-toth/shipperkit/issues/67)) ([8509d93](https://github.com/matyas-toth/shipperkit/commit/8509d931f742dadea13b61d1a66ba283f144836e))

## [1.0.0-rc.26](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.25...v1.0.0-rc.26) (2026-11-11)


### Features

* load instance saves from the first-run UI ([#62](https://github.com/matyas-toth/shipperkit/issues/62)) ([895e273](https://github.com/matyas-toth/shipperkit/commit/895e27312e1c32540b2b5f8b4f40c1e495386526))

## [1.0.0-rc.25](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.24...v1.0.0-rc.25) (2026-11-11)


### Features

* lead the landing product section with deploy anything ([#58](https://github.com/matyas-toth/shipperkit/issues/58)) ([8d53cf7](https://github.com/matyas-toth/shipperkit/commit/8d53cf7c6e44e9f5930d7adbc7d3709a980ee4d7))
* open the landing through the Shipper mark ([#59](https://github.com/matyas-toth/shipperkit/issues/59)) ([8ce4089](https://github.com/matyas-toth/shipperkit/commit/8ce40891203c7a2398404fccc0cf9d1f005af4cb))
* rework selects, checkboxes and action menus ([#61](https://github.com/matyas-toth/shipperkit/issues/61)) ([b65b02c](https://github.com/matyas-toth/shipperkit/commit/b65b02c1af75c74ddcc1d4bee55123822d66875d))


### Bug Fixes

* calm the landing mark reveal ([#60](https://github.com/matyas-toth/shipperkit/issues/60)) ([b24e65a](https://github.com/matyas-toth/shipperkit/commit/b24e65a127c28df829ce4fdc5144b5062e64b025))
* force the landing installer redirect ([#56](https://github.com/matyas-toth/shipperkit/issues/56)) ([d5e939a](https://github.com/matyas-toth/shipperkit/commit/d5e939ac6cb9966b1ffc903a3b2c9722a7c31b25))

## [1.0.0-rc.24](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.23...v1.0.0-rc.24) (2026-11-10)


### Features

* polish the first-run and launch surfaces ([#54](https://github.com/matyas-toth/shipperkit/issues/54)) ([7c8c3f4](https://github.com/matyas-toth/shipperkit/commit/7c8c3f444b2ed65e4f6d5ae57f733e3649a8282a))

## [1.0.0-rc.23](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.22...v1.0.0-rc.23) (2026-11-10)


### Bug Fixes

* send CSRF tokens from settings mutations ([#51](https://github.com/matyas-toth/shipperkit/issues/51)) ([d0ad10a](https://github.com/matyas-toth/shipperkit/commit/d0ad10a5705882d617fc3a36f0a0c18ddd3f1059))

## [1.0.0-rc.22](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.21...v1.0.0-rc.22) (2026-11-10)


### Features

* administrator-provisioned collaboration and the new auth experience ([#49](https://github.com/matyas-toth/shipperkit/issues/49)) ([530abb7](https://github.com/matyas-toth/shipperkit/commit/530abb7fe07bd1da47fa8ae57a38dfd495ed324d))

## [1.0.0-rc.21](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.20...v1.0.0-rc.21) (2026-11-09)


### Features

* add liquid-glass mobile bottom navigation ([#48](https://github.com/matyas-toth/shipperkit/issues/48)) ([c244d2f](https://github.com/matyas-toth/shipperkit/commit/c244d2f1c82a5a6b5a0b4871b7b30ee84af1d181))
* add simple application creation with the original manual wizard ([#42](https://github.com/matyas-toth/shipperkit/issues/42)) ([57352f0](https://github.com/matyas-toth/shipperkit/commit/57352f0e2847f7ec6a4a3abec1960b76d68bca2b))
* first-class databases, networking and service terminal ([#45](https://github.com/matyas-toth/shipperkit/issues/45)) ([d7b6e3b](https://github.com/matyas-toth/shipperkit/commit/d7b6e3b51d2845d3bac333bb07a999041bf8013b))
* ship the polished Shipper landing page ([#44](https://github.com/matyas-toth/shipperkit/issues/44)) ([19e0208](https://github.com/matyas-toth/shipperkit/commit/19e020876ece33d59000c38317245aa9d67c7895))
* show deployment history for database resources ([#46](https://github.com/matyas-toth/shipperkit/issues/46)) ([68931cb](https://github.com/matyas-toth/shipperkit/commit/68931cb3ff016f3f2710a4582f28e13614b9984b))


### Bug Fixes

* simplify application overview and surface resource usage ([#47](https://github.com/matyas-toth/shipperkit/issues/47)) ([474ec20](https://github.com/matyas-toth/shipperkit/commit/474ec20abb5ea6ede64240fdc025ed63ffd5fb6d))

## [1.0.0-rc.20](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.19...v1.0.0-rc.20) (2026-11-07)


### Bug Fixes

* remove settings group icons ([#40](https://github.com/matyas-toth/shipperkit/issues/40)) ([d3e3e6c](https://github.com/matyas-toth/shipperkit/commit/d3e3e6c009dfe976d1ab771f9110e855f09c5e95))

## [1.0.0-rc.19](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.18...v1.0.0-rc.19) (2026-11-07)


### Bug Fixes

* hide stale update results ([#38](https://github.com/matyas-toth/shipperkit/issues/38)) ([97bc68b](https://github.com/matyas-toth/shipperkit/commit/97bc68bb270c80f3aaefefc5dc26fbce5f1de625))

## [1.0.0-rc.18](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.17...v1.0.0-rc.18) (2026-11-07)


### Bug Fixes

* keep update progress on the current request ([#36](https://github.com/matyas-toth/shipperkit/issues/36)) ([6a0419e](https://github.com/matyas-toth/shipperkit/commit/6a0419e269691f8f81d2d66f9a751e513781ac71))

## [1.0.0-rc.17](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.16...v1.0.0-rc.17) (2026-11-07)


### Bug Fixes

* keep the interface mounted through an update ([#34](https://github.com/matyas-toth/shipperkit/issues/34)) ([d4e3645](https://github.com/matyas-toth/shipperkit/commit/d4e3645858972d1cdd8ad52ee4f4319c400a762b))

## [1.0.0-rc.16](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.15...v1.0.0-rc.16) (2026-11-07)


### Bug Fixes

* describe the available update in the badge ([#31](https://github.com/matyas-toth/shipperkit/issues/31)) ([f250f73](https://github.com/matyas-toth/shipperkit/commit/f250f738e3c9bf273890fd2faa32f98631ca4e5e))

## [1.0.0-rc.15](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.14...v1.0.0-rc.15) (2026-11-07)


### Bug Fixes

* resolve the release feed commit before reading it ([#29](https://github.com/matyas-toth/shipperkit/issues/29)) ([cc10f33](https://github.com/matyas-toth/shipperkit/commit/cc10f331d18852497cb6865020503b80f0edc166))

## [1.0.0-rc.14](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.13...v1.0.0-rc.14) (2026-11-07)


### Bug Fixes

* report the latest checked release ([#27](https://github.com/matyas-toth/shipperkit/issues/27)) ([9db38e9](https://github.com/matyas-toth/shipperkit/commit/9db38e94b5ed83f4c147d75c68554113416f9349))

## [1.0.0-rc.13](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.12...v1.0.0-rc.13) (2026-11-07)


### Bug Fixes

* build each release once ([#25](https://github.com/matyas-toth/shipperkit/issues/25)) ([72bb866](https://github.com/matyas-toth/shipperkit/commit/72bb8669315bf42ef0d49cd9a51e09f1534b4718))

## [1.0.0-rc.12](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.11...v1.0.0-rc.12) (2026-11-07)


### Bug Fixes

* bypass stale release feed caches ([#23](https://github.com/matyas-toth/shipperkit/issues/23)) ([0a61ca6](https://github.com/matyas-toth/shipperkit/commit/0a61ca6b17cf4c303357d9684f451922a90cc528))

## [1.0.0-rc.11](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.10...v1.0.0-rc.11) (2026-11-07)


### Bug Fixes

* allow pausing automatic staging deployments ([#21](https://github.com/matyas-toth/shipperkit/issues/21)) ([4d63082](https://github.com/matyas-toth/shipperkit/commit/4d630827fd538625c36f4f6782950f673fea701f))

## [1.0.0-rc.10](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.9...v1.0.0-rc.10) (2026-11-07)


### Bug Fixes

* retry update checks while the host helper starts ([#19](https://github.com/matyas-toth/shipperkit/issues/19)) ([1771c8f](https://github.com/matyas-toth/shipperkit/commit/1771c8f9512edfa3224761c43fce45d86b540495))

## [1.0.0-rc.9](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.8...v1.0.0-rc.9) (2026-11-07)


### Features

* distribute control-plane updates ([#17](https://github.com/matyas-toth/shipperkit/issues/17)) ([21216ad](https://github.com/matyas-toth/shipperkit/commit/21216ad35041b879f625598858b17130ee1b0d7b))

## [1.0.0-rc.8](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.7...v1.0.0-rc.8) (2026-11-07)


### Features

* connect GitHub organization repositories ([#14](https://github.com/matyas-toth/shipperkit/issues/14)) ([adda47a](https://github.com/matyas-toth/shipperkit/commit/adda47a51e469bfeff06e0770f50fe62b6d96ff6))
* provide internal database connection strings ([#15](https://github.com/matyas-toth/shipperkit/issues/15)) ([ed96425](https://github.com/matyas-toth/shipperkit/commit/ed96425ad04151463225ca022370b5cc06894d52))


### Bug Fixes

* handle GitHub repository loading and account switches ([#13](https://github.com/matyas-toth/shipperkit/issues/13)) ([fa3de98](https://github.com/matyas-toth/shipperkit/commit/fa3de98ab8da0ad49c8211c7a54e0b5edc39a404))
* send Discord-compatible webhook notifications ([#12](https://github.com/matyas-toth/shipperkit/issues/12)) ([8708de6](https://github.com/matyas-toth/shipperkit/commit/8708de6ea013d58df9ce83e39138ee510eb03037))

## [1.0.0-rc.7](https://github.com/matyas-toth/shipperkit/compare/v1.0.0-rc.6...v1.0.0-rc.7) (2026-11-07)


### Features

* report the running version from the health endpoint ([#5](https://github.com/matyas-toth/shipperkit/issues/5)) ([d64c8c5](https://github.com/matyas-toth/shipperkit/commit/d64c8c53cec24753351df0d924f4b09ff8cc976a))

## Changelog

Release notes are generated from conventional commits by release-please.
