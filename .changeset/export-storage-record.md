---
'@nestjs/throttler': patch
---

Export `ThrottlerStorageRecord` from the package root. `ThrottlerStorage.increment()` returns it, so a custom storage can name its return type without a deep import into `dist`.
