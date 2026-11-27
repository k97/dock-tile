# Dock Tile

Multi-instance macOS utility (macOS 15.0+) that creates customizable dock tiles via helper bundles. Swift 6, SwiftUI + AppKit hybrid. v2.8.1 released.

## Commands

```bash
# Prerequisite (once per clone / after `cargo clean`): build the vendored icon compiler.
# The Xcode build phase copies Vendor/actool/target/release/docktile-actool into the app;
# without it the build fails. Needs a Rust toolchain (https://rustup.rs).
./Scripts/build-compiler.sh

# Build Debug
xcodebuild -project DockTile.xcodeproj -scheme DockTile -configuration Debug build

# Build Release
xcodebuild -project DockTile.xcodeproj -scheme DockTile -configuration Release build
```

## Dev vs Release Builds

Debug and Release use **separate data paths** to prevent dev data mixing with production:

| | Debug | Release |
|---|---|---|
| Bundle ID suffix | `.dev` | (none) |
| Config file | `com.docktile.dev.configs.json` | `com.docktile.configs.json` |
| Support folder | `DockTile-Dev/` | `DockTile/` |

Controlled via Info.plist variables (`DTEnvironment`, `DTHelperPrefix`, `DTPrefsFilename`, `DTSupportFolder`). Always use Debug configuration for development.

## Rules

- [Coding Guardrails](/.claude/rules/coding-guardrails.md) — think first, simplest change, surgical diff, verified before done
- [Architecture](/.claude/rules/architecture.md) — Helper bundles, Ghost/App mode, NSPopover, CFPreferences, Dock action rules
- [Popover Appearance](/.claude/rules/popover-appearance.md) — Per-layout Grid/List popover settings, shared suite, apply-to-running-helpers
- [Smart Add](/.claude/rules/smart-add.md) — On-device tile suggestions on +, pure ranking seams, opt-out toggle
- [Dock Lock](/.claude/rules/dock-lock.md) — Pin Dock to one display, CGEvent tap, Accessibility permission
- [Menu Bar Icon](/.claude/rules/menu-bar.md) — Optional status item listing tiles, shared Dock menu builder, stay-resident rule, quiet login launch (hidden window), one main app, install updates while idle
- [Start at Login](/.claude/rules/login-items.md) — SMAppService launcher agent, opt-out default, reconcile-on-launch (Sparkle fix)
- [App Relocation](/.claude/rules/app-relocation.md) — Move-to-/Applications nudge, translocation guard on helper generation, Release-only
- [Development](/.claude/rules/development.md) — Code patterns, schema evolution, shared utilities
- [Testing](/.claude/rules/testing.md) — Swift Testing framework, commands, coverage targets
- [Driving the Dev Build](/.claude/rules/driving-the-dev-build.md) — capture by window ID not screen rect (privacy), AX single-`to` form, test host = dev app
- [CI & Release](/.claude/rules/ci-release.md) — GitHub Actions, Sparkle updates, code signing
- [Localization](/.claude/rules/localization-macos.md) — String Catalogs, en-GB source + en-US/en-AU, machine-first zh-Hans/ja/de/ru/fr reviewed via `docs/l10n/` sheets, `Scripts/l10n/l10n.py` round trip
- [Icon System](/.claude/rules/icon-system.md) — Declarative per-tile `Assets.car` on macOS 26+, legacy `.icns` bake as pre-26 fallback, icon styles, Icon Composer format, Apps face (grid of the tile's own apps on system glass)
- [Icon Style Detection](/.claude/rules/icon-style-detection.md) — Pre-macOS-26 fallback only: event-driven (no timer), KVO-primary, unresolved→no-op, seal re-signing, launch self-heal
- [Analytics](/.claude/rules/analytics.md) — Firebase Analytics + Crashlytics, consent gating, dSYM upload
- [Website](/website/CLAUDE.md) — Marketing site (Next.js); own CLAUDE.md + rules in `website/.claude/rules/`. Keep app and website changes in separate sessions.
- [Diagnostics](/.claude/rules/diagnostics.md) — Cross-process Copy Diagnostics, dev-verbose/prod-quiet, `ui()` click tracing, `measure()` workflow timing
- [Performance Measurement](/.claude/rules/performance-measurement.md) — same-session A/B only, binary-swap a helper without a Dock restart, ten-open leak check
- [Website Assets](/.claude/rules/website-assets.md) — Favicon/webp generation, screenshot blur placeholders

## Gates

Run the `stage-gate` skill at each boundary, even when the work looks finished — dispatch a fresh reviewer, do not gate your own work: plan written → `--plan`, code written before push → `--dev`, merged → `--release`.

Gate commits: auto

## Verification

After making changes, run tests before committing:
```bash
xcodebuild test -project DockTile.xcodeproj -scheme DockTile -configuration Debug \
  -destination 'platform=macOS' -only-testing:DockTileTests CODE_SIGNING_ALLOWED=NO
```

When `Scripts/l10n/`, `AppStrings.swift` or the String Catalog changed, also run what CI runs:
```bash
python3 -I -m unittest discover -s Scripts/l10n -p 'test_*.py'
python3 -I Scripts/l10n/l10n.py check
```

Run the `xcodebuild test` suite with the Mac on the **Default** icon style: two App Grid preview tests read Finder's live icon
and fail under Clear/Tinted (see [Testing](/.claude/rules/testing.md)).

Tests leave the shared Debug product effectively unsigned (SMAppService then fails with -67056).
Before launching the dev app afterwards: rebuild WITHOUT that flag and check `codesign --verify`
passes — see [Driving the Dev Build](/.claude/rules/driving-the-dev-build.md).
