# Ember & Tide

## Theme changes

- Update the source palettes and mappings in `src/`, then run `npm run build` and commit the generated JSON in `themes/`.
- Define new light and dark pairs in `src/palettes/collection.mjs`. Register both variants in `package.json` and add their README previews and swatches. Keep the original labels and contribution paths stable.
- Use Node.js 22 or later. Before opening a PR, run `npm ci`, `npm run check:generated`, `npm run package` and `npm run validate:vsix`.
- Keep the extension declarative. The only direct development dependency is the VS Code packager.

## Releases

- Update `package.json`, `package-lock.json` and `CHANGELOG.md` together in a reviewed release PR. Keep public release clearance in line with [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Get the repository owner's approval before pushing or manually dispatching a publishing tag. Tag the release commit on `main` with the exact stable version, for example `v1.0.1`.
- Keep `publish.yml` as the only Marketplace publishing entry point. It packages and verifies the VSIX before its OIDC job runs. The reusable `release.yml` attaches that artifact to GitHub and creates a draft when necessary.
- Use the Marketplace Trusted Publishing policy documented in the [README](README.md#marketplace-trusted-publishing). For an approved manual retry, dispatch `publish.yml` using the existing tag as the ref. Keep the tag fixed, and use a new version for changed contents.
