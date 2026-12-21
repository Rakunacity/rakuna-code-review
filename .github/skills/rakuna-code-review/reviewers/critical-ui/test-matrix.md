# Risk-based QA matrix

For each critical flow select combinations that exercise its risks and one control.
For a full QA plan consider all axes below against supported platforms. State what was
run, what is suggested, and which combinations remain unverified. Avoid a full Cartesian
product by default. Include expected outcome and recovery in each manual case.

- 320–360 and 375 CSS px, tablet portrait and landscape, 1366×768, 1920×1080,
  laptop scaling at 125%, browser zoom at 200%, large OS fonts and virtual keyboard.
- Chrome, Firefox, Edge, Safari on macOS and iOS, keyboard only and VoiceOver.
- Slow or offline network, timeout after commit, double activation, two tabs, expiry,
  a version change with an open tab, theme switch and direction change.
- Locale and offset extremes (UTC−12 and UTC+14), date boundaries and long translations.
- Where available propose Playwright viewport, locale and timezone fixtures with
  actionability and outcome assertions. Use existing axe checks as supplemental evidence.
  Keep device-specific, keyboard and screen-reader checks visible. No live transactions,
  installs or unauthorized execution. PR mode permits static and existing CI evidence only.
