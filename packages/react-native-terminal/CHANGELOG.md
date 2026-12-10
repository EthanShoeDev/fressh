# @fressh/react-native-terminal

## 0.2.0

### Minor Changes

- [`c5d8485`](https://github.com/EthanShoeDev/fressh/commit/c5d8485f61b9ba1d5e907841ff5e0747d0fae8f9) Thanks [@EthanShoeDev](https://github.com/EthanShoeDev)! - Update the SSH stack to russh 0.66 and the bindings to uniffi-bindgen-react-native 0.31.0-8. Connections now prefer the post-quantum `mlkem768x25519-sha256` key exchange when the server offers it. SHA-1 MACs (`hmac-sha1`) are no longer offered, which can rule out very old servers.

- [`5b720aa`](https://github.com/EthanShoeDev/fressh/commit/5b720aa8f2fd3de849c209a7a0321b791dbe3455) Thanks [@EthanShoeDev](https://github.com/EthanShoeDev)! - Support React Native 0.88 (Expo SDK 58). The Nitro view bindings are regenerated with nitrogen 0.37, so `react-native-nitro-modules` >= 0.37.0 is now required (raised from 0.35.0). Nitro 0.37 fixes the dangling view-props reference upstream, so the local nitrogen patch is gone. `TerminalRenderConfig`'s optional fields now also accept `undefined`, so they can be passed through under `exactOptionalPropertyTypes`.

### Patch Changes

- [`5107e53`](https://github.com/EthanShoeDev/fressh/commit/5107e53ba67c413ec15130a9d10d1961dd61e1e2) Thanks [@EthanShoeDev](https://github.com/EthanShoeDev)! - Fix RSA key authentication against modern OpenSSH servers, which reject SHA-1 signatures. RSA keys now sign with SHA-512 or SHA-256 when the server supports them.

## 0.1.1

### Patch Changes

- [#15](https://github.com/EthanShoeDev/fressh/pull/15) [`4e111d3`](https://github.com/EthanShoeDev/fressh/commit/4e111d303cebeb899ef7b7177121911198df8092) Thanks [@EthanShoeDev](https://github.com/EthanShoeDev)! - Publish via npm OIDC trusted publishing with provenance. Stable (`latest`), prerelease (`rc`), and canary (`@canary` snapshot) lines are now cut from GitHub Actions with no long-lived npm token, and published tarballs carry a verified provenance attestation.
