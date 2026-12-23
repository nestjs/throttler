---
'@nestjs/throttler': patch
---

Coerce a numeric string for `ipv6SubnetPrefix` to a number, like `limit`, `ttl` and `blockDuration`. A value read from the environment, such as `'48'`, was silently ignored and the default `/64` was used instead.
