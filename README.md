# Ember & Tide

A refined, warm dark theme and a calming coastal light theme, designed for comfortable, focused development.

Ember & Tide pairs cocoa and coral with linen and coastal teal. Both variants style the editor, workbench and integrated terminal. The syntax rules give mixed PHP and HTML, WordPress templates, CSS and TypeScript a consistent set of colours across TextMate and semantic highlighting.

## Dark

Cocoa surfaces frame warm text. Coral marks focus and active controls, with sage strings, teal calls and amber types.

![Ember & Tide Dark in VS Code with a WordPress template open](assets/screenshots/dark.png)

![Ember & Tide Dark swatches for canvas, sidebar, text, accent, string and function](assets/palette-dark.png)

## Light

Ivory and linen surfaces keep the editor soft, with slate text and a coastal teal focus colour.

![Ember & Tide Light in VS Code with a WordPress template open](assets/screenshots/light.png)

![Ember & Tide Light swatches for canvas, sidebar, text, accent, string and function](assets/palette-light.png)

## Install and select a theme

Requires VS Code 1.100 or later. Build the VSIX using the development instructions below, then run:

```sh
code --install-extension ember-and-tide-1.0.0.vsix
```

You can also open the Extensions view, choose **Install from VSIX…** from its menu, and select the package. Open **Preferences: Color Theme** from the Command Palette and choose **Ember & Tide Dark** or **Ember & Tide Light**.

For automatic switching with your system appearance, add these entries to your user `settings.json`:

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Ember & Tide Dark",
  "workbench.preferredLightColorTheme": "Ember & Tide Light"
}
```

## Language coverage

- PHP and WordPress templates, including PHP embedded in HTML
- HTML, CSS, SCSS, Sass, JavaScript, TypeScript, JSX and TSX
- JSON, JSONC, YAML, XML, SVG, Markdown, Nunjucks and Twig
- SQL, Bash, Zsh, Swift, Python, Dockerfiles, INI and environment files

The theme uses the TextMate grammars and semantic token providers available in your editor. Indentation-based Sass, Nunjucks and Twig require a grammar extension. To inspect SVG source, reopen the image with the text editor. When a provider such as Intelephense supplies semantic tokens, the theme maps standard token types for symbols such as functions, methods, classes, properties and parameters. The `examples/` folder covers all the file types listed above.

## Readability

The validator checks normal-text contrast against editor, current-line and selected backgrounds. It also checks representative workbench states and all ANSI foreground colours on the terminal background. Focus and diagnostic indicators have separate 3:1 checks. VS Code supplies Git letter badges and diff insertion/deletion markers alongside the theme colours.

The dark editor keeps the reference canvas `#151011` and coral `#ff6b4a`. Its muted text uses the lighter `#a49591` for comments and inactive labels. The light editor keeps linen `#faf6ee` and source teal `#208096`. Buttons and links use deeper teal `#186b7e`, and secondary text uses `#5d646b` to hold contrast across tinted surfaces.

## Local development

Use Node.js 22 or later. Open this directory in VS Code and press **F5** to launch **Preview Ember & Tide** with the sample files in an Extension Development Host.

```sh
npm ci
npm run build
npm run validate
npm run check:generated
npm run package
npm run validate:vsix
```

The build reads the two palettes in `src/palettes/` and shared mappings in `src/`. Commit the regenerated files in `themes/` when changing their source. The validator checks workbench IDs against a snapshot of the [official VS Code Theme Color reference](https://code.visualstudio.com/api/references/theme-color), dated 14 December 2026. VSIX validation uses the `unzip` CLI. The official `@vscode/vsce` packager is the sole direct development dependency.

For a manual visual pass, open `examples/tide-journal.php` and `examples/tides.ts` in the development host. Use **Developer: Inspect Editor Tokens and Scopes** on PHP tags, calls, interpolations and CSS custom properties. Check Find, Quick Pick, terminal output and a side-by-side diff in each variant.

## Credits and distribution

Ember & Tide was created by Matthew Allen. The palettes draw inspiration from **Cinder Peak & Coastal Linen** by **michtesar**, originally ported from **Rex**. [Theme page](https://t3themes.com/themes/cinder-peak-coastal-linen/) · [Original JSON](https://github.com/SunkenInTime/t3-themes/blob/main/themes/cinder-peak-coastal-linen.json) · [Source repository](https://github.com/SunkenInTime/t3-themes)

This build is available for local evaluation. The reference theme’s redistribution terms remain unverified. See the [project licence](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md) before public distribution.

## Release process

1. Confirm public distribution clearance before the first Marketplace release. If the repository stays private, use publicly accessible HTTPS URLs for the images in the Marketplace README.
2. Update the version in `package.json` and `package-lock.json`, and record the changes in `CHANGELOG.md`. Open a release PR and wait for approval and CI to pass.
3. After merging to `main`, tag the approved release commit with the same stable version and push that tag. For a release whose manifest version is `1.0.1`, run these commands on that commit.

   ```sh
   git tag -a v1.0.1 -m "Ember & Tide 1.0.1"
   git push origin refs/tags/v1.0.1
   ```

The workflow checks that the tag points to a commit on `main`, that the version matches the manifest, and that both themes and the VSIX pass validation. It publishes that VSIX to the Marketplace using GitHub OIDC, then attaches the same workflow artifact to a GitHub release for the tag. It creates a draft when there is no release yet. Review the draft and publish it on GitHub when ready.

To retry an approved release manually after `publish.yml` is on `main`, run `gh workflow run publish.yml --ref v1.0.1` using the existing tag. Branch runs and pull requests cannot publish. Retries skip an existing Marketplace version and preserve a VSIX that is already attached to the GitHub release.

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
