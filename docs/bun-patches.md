# Why each `bun patch` exists

Running log of every entry in the root `package.json` `patchedDependencies`. Each patch is a
local fix to a dependency that we couldn't (yet) get upstream. **When you add, update, or remove
a patch, update this doc** — say what broke, why the patch is the right fix, and link the
upstream issue/PR if one exists (file one if it doesn't).

To create one: `bun patch <pkg>` → edit `node_modules/<pkg>` → `bun patch --commit 'node_modules/<pkg>'`.
Bun writes `patches/<pkg>@<version>.patch` and registers it. Patches are keyed to the exact
version — bumping the dep means re-applying (and re-validating) the patch.

## `metro@0.88.1` / `metro-runtime@0.88.1` — react-native-worklets Bundle Mode support

- **Added:** 2026-06-12 (as `0.84.4`), with the themed-background WebGPU migration
  (react-native-effects' off-thread render loop requires worklets **Bundle Mode**). Moved to
  `0.87.1` with the Expo SDK 58 upgrade (2026-11-01) and to `0.88.1` with Expo 58.1 (2026-12-10).
- **Why:** Bundle Mode extracts each worklet into a separate on-disk module
  (`react-native-worklets/.worklets/<id>.js`) *during* the babel transform — after Metro's file
  crawl — so Metro throws `Failed to get the SHA-1 for: ….worklets/<id>.js` on every bundle. The
  `metro` patch short-circuits SHA-1 computation for `.worklets` paths; the `metro-runtime` patch
  propagates Fast Refresh updates into the worklet runtime. These are **verbatim upstream patches
  from Software Mansion**, shipped for exactly this purpose — we did not author them. (From
  0.87.1 upstream dropped the old `require.js` `getModules` hunk; worklets 0.13 no longer calls it.)
  Upstream's newest patches are for 0.88.0; they apply to 0.88.1 unchanged.
- **Version pin:** `@expo/metro` 58.1 pins the metro family to exactly `0.88.1`, while RN 0.88's own
  packages ask for `^0.87.1`, which would install a second metro. The root `overrides` pin
  every `metro*` package to `0.88.1`, so one metro exists and these patches apply to the copy
  Expo runs. Move the overrides and these patches together whenever `@expo/metro` moves.
- **Upstream:** documented at
  [Bundle Mode setup](https://docs.swmansion.com/react-native-worklets/docs/bundleMode/setup/);
  patch files from
  [software-mansion/react-native-reanimated → packages/react-native-worklets/bundleMode/patches](https://github.com/software-mansion/react-native-reanimated/tree/main/packages/react-native-worklets/bundleMode/patches)
  (`patch-package/metro/metro+0.88.0+001+bundle-mode.patch`,
  `…/metro-runtime/metro-runtime+0.88.0.patch`; on `main` only — the `worklets-0.13.x` tags stop at 0.84.4).

## Removed patches

Kept for history; each was dropped with the Expo SDK 58 / RN 0.88 upgrade (2026-11-01) unless
noted.

- **`react-native-webgpu@0.19.2`** (dropped 2026-12-10 with `0.27.1`) — the module never set
  `ndkVersion`, so AGP fell back to its built-in default NDK, which the flake does not install.
  Fixed upstream by
  [wcandillon/react-native-webgpu#601](https://github.com/wcandillon/react-native-webgpu/pull/601):
  its `build.gradle` now uses the app's `ndkVersion` and `ndkPath`.
- **`nitrogen@0.35.9`** — Nitro view props never reached the native renderer (RN's
  `ConcreteShadowNode::getConcreteSharedProps()` returns a dangling reference, and nitrogen's
  generated `adopt()` was its sole caller). Fixed upstream in nitro 0.37.0
  ([mrousavy/nitro#1502](https://github.com/mrousavy/nitro/pull/1502), "Avoid dangling View
  props reference"): nitrogen no longer generates `adopt()`; the shared
  `ViewComponentDescriptor` in react-native-nitro-modules uses `getProps()`. RN 0.88.1 still has
  the dangling accessor, but nitro 0.37.1 never calls it.
- **`expo-modules-jsi@56.0.8` / `expo-modules-core@56.0.15`** — Swift 6.2 / Xcode 26 rejected
  `weak let` and mutable stored properties on `Sendable` classes
  ([expo/expo#46242](https://github.com/expo/expo/issues/46242)). `expo-modules-jsi` 58 has no
  `weak let` left (runtime references were redesigned; its changelog fixes the Xcode 26 build in
  #51040). `expo-modules-core` 58 keeps one `private weak let appContext`
  (`ios/Core/SharedObjects/SharedObjectRegistry.swift`), which is legal from Swift 6.3
  (SE-0481), and SDK 58's minimum is Xcode 26.4 (Swift 6.3). Only a local build with Xcode ≤ 26.3
  would need it back.
- **`react-native-effects@0.2.0`** — `ShaderView` didn't forward `transparent` to the webgpu
  `<Canvas>`. Fixed in 0.3.0, and moot anyway: react-native-webgpu 0.19 removed the Canvas
  `transparent` prop (its Android TextureView is translucent by default).
- **`react-native-webgpu@0.5.15`, teardown half** — `SurfaceInfo::getCurrentTexture` could return
  a null texture when a worklet render loop outlived its surface (Android tab switch), crashing
  Dawn in `createView`. 0.19's rewritten `SurfaceRegistry.h` documents `getCurrentTexture` as
  "never returns null" and falls back to an offscreen texture when the surface is gone. **Needs
  device QA** of the Android tab-switch teardown to confirm.
