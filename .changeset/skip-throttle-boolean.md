---
'@nestjs/throttler': patch
---

`@SkipThrottle(true)` and `@SkipThrottle(false)` now apply to the default throttler, as the README and the JSDoc of the decorator show. Before, a boolean set no metadata, so `@SkipThrottle(true)` left the route throttled and `@SkipThrottle(false)` did not undo a `@SkipThrottle()` on the controller.
