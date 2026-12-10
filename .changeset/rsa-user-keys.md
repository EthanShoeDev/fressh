---
'@fressh/react-native-terminal': patch
---

Fix RSA key authentication against modern OpenSSH servers, which reject SHA-1 signatures. RSA keys now sign with SHA-512 or SHA-256 when the server supports them.
