# Ember & Tide

Ember & Tide is an independently designed collection of eight colour themes for Visual Studio Code. Four colour families pair light and dark appearances with softly tinted surfaces, distinct syntax colours and clear focus states. Each theme carries its palette through the editor, integrated terminal and workbench.

## Ember & Tide

Warm charcoal and volcanic orange in Dark. Linen, slate and coastal cyan in Light. Both use herbal greens for strings and warm copper tones for numbers.

| Dark | Light |
| --- | --- |
| ![Ember & Tide Dark in VS Code with a WordPress template and TypeScript open](assets/screenshots/ember-and-tide-dark.png) | ![Ember & Tide Light in VS Code with a WordPress template and TypeScript open](assets/screenshots/ember-and-tide-light.png) |
| ![Ember & Tide Dark editor, sidebar, text and accent swatches](assets/palette-ember-and-tide-dark.png) | ![Ember & Tide Light editor, sidebar, text and accent swatches](assets/palette-ember-and-tide-light.png) |

## Amethyst

Plum and lavender surfaces with electric violet controls, pink constants and cool blue function calls.

| Dark | Light |
| --- | --- |
| ![Amethyst Dark in VS Code with a WordPress template and TypeScript open](assets/screenshots/ember-and-tide-amethyst-dark.png) | ![Amethyst Light in VS Code with a WordPress template and TypeScript open](assets/screenshots/ember-and-tide-amethyst-light.png) |
| ![Amethyst Dark editor, sidebar, text and accent swatches](assets/palette-ember-and-tide-amethyst-dark.png) | ![Amethyst Light editor, sidebar, text and accent swatches](assets/palette-ember-and-tide-amethyst-light.png) |

## Golden Hour

Toasted neutrals and vivid golden yellow. The light variant pairs deep amber text with brighter gold focus indicators.

| Dark | Light |
| --- | --- |
| ![Golden Hour Dark in VS Code with a WordPress template and TypeScript open](assets/screenshots/ember-and-tide-golden-hour-dark.png) | ![Golden Hour Light in VS Code with a WordPress template and TypeScript open](assets/screenshots/ember-and-tide-golden-hour-light.png) |
| ![Golden Hour Dark editor, sidebar, text and accent swatches](assets/palette-ember-and-tide-golden-hour-dark.png) | ![Golden Hour Light editor, sidebar, text and accent swatches](assets/palette-ember-and-tide-golden-hour-light.png) |

## Verdant

Quiet, grey-green surfaces with emerald controls, leafy strings and cooler cyan function calls.

| Dark | Light |
| --- | --- |
| ![Verdant Dark in VS Code with a WordPress template and TypeScript open](assets/screenshots/ember-and-tide-verdant-dark.png) | ![Verdant Light in VS Code with a WordPress template and TypeScript open](assets/screenshots/ember-and-tide-verdant-light.png) |
| ![Verdant Dark editor, sidebar, text and accent swatches](assets/palette-ember-and-tide-verdant-dark.png) | ![Verdant Light editor, sidebar, text and accent swatches](assets/palette-ember-and-tide-verdant-light.png) |

## Install and choose a theme

Requires VS Code 1.100 or later. Install Ember & Tide from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=matthewjrallen.ember-and-tide), or build and install the VSIX locally.

```sh
code --install-extension ember-and-tide-1.1.1.vsix
```

You can also choose **Install from VSIX…** from the Extensions view menu. Open **Preferences: Color Theme** in the Command Palette, type **Ember & Tide**, and select any of the eight themes. The original **Ember & Tide Dark** and **Ember & Tide Light** retain their names.

### Follow system appearance

Enable **Window: Auto Detect Color Scheme** and set **Workbench: Preferred Dark Color Theme** and **Workbench: Preferred Light Color Theme** to your chosen pair. For Amethyst, put these entries in your user `settings.json`.

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Ember & Tide Amethyst Dark",
  "workbench.preferredLightColorTheme": "Ember & Tide Amethyst Light"
}
```

## Languages and readability

The syntax system pairs TextMate scopes with semantic token colours for functions, classes, types, properties, parameters and other symbols. The rules cover PHP, mixed PHP and HTML in WordPress templates, CSS, SCSS, JavaScript, TypeScript, Swift, Python, SQL, Bash, Zsh, JSON, YAML, Markdown, XML and SVG. Nunjucks, Twig and indentation-based Sass use the grammar supplied by your installed language extension. Intelephense can provide semantic tokens for PHP symbols.

The validator checks text contrast at 4.5:1 for syntax roles against the editor, current line, selection and search highlights. It checks representative workbench states, including badges and chat controls, all 16 ANSI colours and 3:1 focus and diagnostic indicators. Error, warning, information and Git states share their own semantic palette across each appearance.

## Develop and contribute

Use Node.js 22 or later and the `unzip` CLI. F5 in VS Code launches **Preview Ember & Tide**, an Extension Development Host with fixtures from `examples/`.

```sh
npm ci
npm run build
npm run validate
npm run check:generated
npm run package
npm run validate:vsix
```

Edit family palettes in `src/palettes/collection.mjs` and shared semantic and terminal roles in `src/palettes/index.mjs`. The shared workbench and syntax modules turn those roles into theme rules. For a new family, define the light and dark variants, register their labels and paths in `package.json`, add screenshots and swatches, then rebuild. Commit the regenerated `themes/` files with the source changes.

The validator covers the 14 December 2026 snapshot of the documented workbench colour IDs. It preserves the editor's syntax colours within selections and secondary search matches and leaves the global high-contrast overlays to VS Code. The extension is declarative. The official VS Code packager is its sole direct development dependency. [VS Code Theme Color reference](https://code.visualstudio.com/api/references/theme-color)

For visual review, open `examples/tide-journal.php` and `examples/tides.ts` in the development host. Try **Developer: Inspect Editor Tokens and Scopes**, Find, Quick Pick, terminal output and a side-by-side diff.

## Licence

Ember & Tide is available under the MIT licence. [MIT licence](LICENSE) · [Third-party notices and historical provenance](THIRD_PARTY_NOTICES.md)

## Release process

1. Review any new third-party material and its notices before approving public distribution. Keep README images available over public HTTPS for the Marketplace.
2. Update the version in `package.json` and `package-lock.json`, and record the changes in `CHANGELOG.md`. Open a release PR and wait for approval and CI to pass.
3. After merging to `main`, tag the approved release commit with the same stable version and push that tag. For a release whose manifest version is `1.1.1`, run these commands on that commit.

   ```sh
   git tag -a v1.1.1 -m "Ember & Tide 1.1.1"
   git push origin refs/tags/v1.1.1
   ```

The workflow checks that the tag points to a commit on `main`, that the version matches the manifest, and that all eight themes and the VSIX pass validation. It publishes that VSIX to the Marketplace using GitHub OIDC, then attaches the same workflow artifact to a GitHub release for the tag. It creates a draft when there is no release yet. Review the draft and publish it on GitHub when ready.

To retry an approved release manually after `publish.yml` is on `main`, run `gh workflow run publish.yml --ref v1.1.1` using the existing tag. Branch runs and pull requests cannot publish. Retries skip an existing Marketplace version and preserve a VSIX that is already attached to the GitHub release.

### Marketplace Trusted Publishing

1. Sign in to [Manage Publishers & Extensions](https://marketplace.visualstudio.com/manage) with an account that can manage the `matthewjrallen` publisher.
2. Open **matthewjrallen**, select **Trusted Publishing**, and expand **Create**.
3. Enter the following values and select **Create**.

   | Field | Value |
   | --- | --- |
   | Policy name | `Ember & Tide Marketplace release` |
   | Repository owner | `matthewjrallen` |
   | Repository | `ember-and-tide` |
   | Workflow | `publish.yml` |
   | Environment | Leave blank |

Create the policy when the approved first release is ready. For a private repository, the workflow must complete its first successful token exchange within 48 hours of policy creation. That exchange activates the policy. GitHub supplies the short-lived OIDC credential for `matthewjrallen.ember-and-tide`. [Microsoft’s Trusted Publishing instructions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#publish-with-github-actions-and-trusted-publishing)

Open VSX publication is separate and outside this workflow.

## Report an issue

Include the theme variant, your VS Code version, and the file’s language mode or the name of the affected workbench area. For syntax issues, include a small sample and the scope from **Developer: Inspect Editor Tokens and Scopes**. [Report an issue on GitHub](https://github.com/matthewjrallen/ember-and-tide/issues)
