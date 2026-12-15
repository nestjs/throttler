import { describe, expect, it } from 'vitest';
import { Reflector } from '@nestjs/core';
import { THROTTLER_SKIP } from './throttler.constants';
import { SkipThrottle } from './throttler.decorator';

// Reads the skip flag of a throttler for a route the way ThrottlerGuard does
const isSkipped = (controller: Function, route: string, throttlerName = 'default') =>
  new Reflector().getAllAndOverride<boolean>(THROTTLER_SKIP + throttlerName, [
    controller.prototype[route],
    controller,
  ]);

describe('SkipThrottle', () => {
  it('should skip the default throttler when called without arguments', () => {
    class UsersController {
      @SkipThrottle()
      list() {}
    }

    expect(isSkipped(UsersController, 'list')).toBe(true);
  });

  it('should skip the default throttler when given true', () => {
    class UsersController {
      @SkipThrottle(true)
      list() {}
    }

    expect(isSkipped(UsersController, 'list')).toBe(true);
  });

  it('should throttle a route given false in a controller that skips the default throttler', () => {
    @SkipThrottle()
    class UsersController {
      @SkipThrottle(false)
      create() {}
    }

    expect(isSkipped(UsersController, 'create')).toBe(false);
  });

  it('should skip only the named throttlers when given an object', () => {
    class UsersController {
      @SkipThrottle({ short: true })
      list() {}
    }

    expect(isSkipped(UsersController, 'list', 'short')).toBe(true);
    expect(isSkipped(UsersController, 'list', 'long')).toBeUndefined();
    expect(isSkipped(UsersController, 'list')).toBeUndefined();
  });
});
