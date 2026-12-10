---
'@fressh/react-native-terminal': minor
---

Update the SSH stack to russh 0.66 and the bindings to uniffi-bindgen-react-native 0.31.0-8. Connections now prefer the post-quantum `mlkem768x25519-sha256` key exchange when the server offers it. SHA-1 MACs (`hmac-sha1`) are no longer offered, which can rule out very old servers.
