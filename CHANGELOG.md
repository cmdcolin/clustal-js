## [2.1.0](https://github.com/cmdcolin/clustal-js/compare/v2.0.19...v2.1.0) (2026-12-26)

### Chores

- Drop persisted checkout credentials and the publish job's cache ([08bc027](https://github.com/cmdcolin/clustal-js/commit/08bc0273dabfef7e12640e33ff772e4f49bdc03a))

### Documentation

- Trusted publishing adds provenance without a --provenance flag ([938fca6](https://github.com/cmdcolin/clustal-js/commit/938fca664ab37b72ee43400ffb866926a601967e))
- Npm trust needs --allow-publish and npm 11.15 ([db4f63c](https://github.com/cmdcolin/clustal-js/commit/db4f63c0350f6bb888c6808de1b3011270ab2e89))

### Other Changes

- Point the build badge at main ([0ae293e](https://github.com/cmdcolin/clustal-js/commit/0ae293e16fa7d99596b01aa2a183797d84bd971d))
- Rewrite AI-writing tropes in README and CONTRIBUTING ([816367f](https://github.com/cmdcolin/clustal-js/commit/816367f4198d83aab683edd6e83f05a1b2e5a994))
- Fix doc errors found in the tropes audit ([924b7ec](https://github.com/cmdcolin/clustal-js/commit/924b7ec1d9c10189b3f84e4a1565506857e23fde))
- Restore wording the tropes rewrite changed without a trope ([6953aa1](https://github.com/cmdcolin/clustal-js/commit/6953aa1a6161042b316fbe80d5e80bf1f4fbf475))
- Bump deps, drop unused dev deps and stale ignores ([8954b8b](https://github.com/cmdcolin/clustal-js/commit/8954b8b24078bb67f95ae49fa28f0a74db895770))
- Link the build badge to the workflow's Actions page ([612ca71](https://github.com/cmdcolin/clustal-js/commit/612ca71a3f104f8defc6cbe051cc486cb92b3145))
- Parse CRLF files and end a block at a whitespace-only line ([63c396d](https://github.com/cmdcolin/clustal-js/commit/63c396d7cc0c4101539e5e6d22d18c3f9b202f07))
- Throw when a block does not repeat the first block's rows ([907e57f](https://github.com/cmdcolin/clustal-js/commit/907e57f7363d7659e24a14b2ae3ca985b77ac316))
- Read pairwise ids that hold punctuation, and throw on misread blocks ([25826d9](https://github.com/cmdcolin/clustal-js/commit/25826d9b2d2b1d8d482d44a66b0489616af6a7d4))

## [2.0.19](https://github.com/cmdcolin/clustal-js/compare/v2.0.18...v2.0.19) (2026-10-01)

### Chores

- Render only the commit subject, and link the commit ([d498008](https://github.com/cmdcolin/clustal-js/commit/d498008667d216d955f170079c3f610c0e560550))
- Create a GitHub release for each published tag ([2bd50d7](https://github.com/cmdcolin/clustal-js/commit/2bd50d78e2004b0e7195a2f006a360d9709a4ea9))
- Enforce type strippability in tsconfig ([dd65fce](https://github.com/cmdcolin/clustal-js/commit/dd65fce92c1845cc4881e22e12e4ab6428bc37a8))
- Keep agent worktrees out of the toolchain's way ([dfcb459](https://github.com/cmdcolin/clustal-js/commit/dfcb459dcbdc81824b9b85c036fdb99650289f87))

### Documentation

- Correct the release command in CONTRIBUTING, and its voice ([fb98f04](https://github.com/cmdcolin/clustal-js/commit/fb98f0477409b6ab754dd2ffd3559118dd8c8ae6))

## [2.0.18](https://github.com/cmdcolin/clustal-js/compare/v2.0.17...v2.0.18) (2026-08-10)

### Chores

- Share one eslint-plugin-unicorn opt-out list across the repos
- Turn off unicorn/prefer-early-return across the repos
- Add git-cliff for changelog generation
- Drop eslint-plugin-unicorn
- Type-check the tests and enforce prettier, as @gmod/bam does
- Let npm publish stop auto-correcting repository.url
- Exempt our own packages from the release quarantine
- Bump pnpm/action-setup to v6.0.10
- Run the test suite as `pnpm test --run`
- Gate preversion on format:check, as CI does
- Gate preversion on typecheck too, as CI does
- Converge package.json on the shape its siblings use

### Documentation

- Mark breaking changes in the generated changelog

### Other Changes

- Revert "chore: converge package.json" — the CHANGELOG prettier step ([2681b94](https://github.com/cmdcolin/clustal-js/commit/2681b9491cc1f65f027f385f89ea5af7c8b67dc4))

# v2.0.1

- Fix preversion build script

# v2.0.0

- Parse pairwise format, outputted by e.g. EMBOSS needle, etc

# v1.0.4

- Fix package name in README

# v1.0.3

- Add generated typescript declarations to output

## v1.0.2

- Add dist folder to package.json

## v1.0.1

Remove unused dependency on @babel/runtime

## v1.0.0

- Initial version parses .aln CLUSTAL files
