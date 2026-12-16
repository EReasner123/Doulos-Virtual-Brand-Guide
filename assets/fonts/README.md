# Fonts

The brand uses two typefaces: **Harlow Duo Serif** (primary: headlines, titles, key brand statements) and **Artico Expanded** (secondary: subheadings, supporting text).

**Harlow Duo Serif:** foundry and license source still to confirm. Once licensed, add its files here the same way as below, with an `@font-face` rule for `"Harlow Duo Serif"`. The page already asks for that family first and falls back to Bellefair.

**Artico Expanded** (cretype, Hyun-Seung Lee) is a commercial font. Buy a license that covers the team's desktop and web use from [MyFonts](https://www.myfonts.com/collections/artico-font-cretype) or [Fontspring](https://www.fontspring.com/fonts/cretype/artico).

Once licensed:

1. Put the desktop files here as `artico-expanded.zip`, then in `index.html` replace
   `<span class="link is-off">Download files <em>To come</em></span>` with
   `<a class="link" href="assets/fonts/artico-expanded.zip" download>Download files</a>`.
2. Put the web files here (for example `ArticoExpanded-Medium.woff2`) and add an `@font-face` rule for `"Artico Expanded"` at the top of `assets/styles.css`. The page already asks for that family first and falls back to Lexend Exa.

Only commit font files if the license allows sharing them, and keep the repo private if it does not allow public distribution.
