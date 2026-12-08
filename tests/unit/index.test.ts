import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { z } from 'zod';

import {
  createRouter,
  defineRoute,
  isErr,
  isOk,
  type Brand,
} from '../../src/index';

type UserId = Brand<string, 'UserId'>;

const routes = {
  home: defineRoute({ path: '/' }),
  team: defineRoute({ path: '/teams/:teamId' }),
  userDetails: defineRoute({
    path: '/users/:userId',
    params: z.object({
      userId: z.string().min(1).transform((value) => value as UserId),
    }),
    search: z.object({
      tab: z.enum(['overview', 'settings']).optional(),
    }),
  }),
};

describe('capstone router runtime', () => {
  it('builds a path from typed params and optional search data', () => {
    const router = createRouter(routes);
    const result = router.buildPath('userDetails', {
      params: { userId: 'user-42' },
      search: { tab: 'settings' },
    });

    expect(isOk(result)).toBe(true);
    expect(result).toEqual({
      ok: true,
      value: '/users/user-42?tab=settings',
    });
  });

  it('skips empty search, encodes params, and keeps invalid input in Err', () => {
    const router = createRouter(routes);

    expect(router.buildPath('home', { params: {} })).toEqual({ ok: true, value: '/' });
    expect(router.buildPath('userDetails', { params: { userId: 'ann lee' } })).toEqual({
      ok: true,
      value: '/users/ann%20lee',
    });
    expect(router.buildPath('userDetails', { params: { userId: 'user-7' }, search: {} })).toEqual({
      ok: true,
      value: '/users/user-7',
    });

    const result = router.navigate('userDetails', {
      params: { userId: '' },
      search: { tab: 'overview' },
    });

    expect(isErr(result)).toBe(true);
    expect(result).toEqual({
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid params for route "userDetails"',
        issues: ['userId: Too small: expected string to have >=1 characters'],
      },
    });
  });

  it('reports a path param that the route schema does not provide', () => {
    const router = createRouter(routes);

    expect(router.buildPath('team', { params: {} })).toEqual({
      ok: false,
      error: {
        code: 'MISSING_PARAM',
        message: 'Missing params: teamId',
        issues: ['teamId'],
      },
    });
    expect(isErr(router.navigate('team', { params: {} }))).toBe(true);
  });

  it('returns a typed navigation record with logging', () => {
    const router = createRouter(routes);
    const result = router.navigate('userDetails', {
      params: { userId: 'user-99' },
      search: { tab: 'overview' },
    });

    expect(isOk(result)).toBe(true);
    expect(result).toEqual({
      ok: true,
      value: {
        id: 'userDetails:/users/user-99?tab=overview',
        name: 'userDetails',
        path: '/users/user-99?tab=overview',
        params: {
          userId: 'user-99',
        },
        search: {
          tab: 'overview',
        },
      },
    });
    expect(router.getLogs()).toEqual(['buildPath:2', 'navigate:2']);
  });

  it('caches repeated successful path builds per input', () => {
    const router = createRouter(routes);
    const input = { params: { userId: 'user-42' }, search: { tab: 'settings' as const } };

    const first = router.buildPath('userDetails', input);
    const second = router.buildPath('userDetails', input);

    expect(first).toEqual({ ok: true, value: '/users/user-42?tab=settings' });
    expect(second).toBe(first);
    expect(router.getStats()).toEqual({ pathBuilds: 1 });

    router.buildPath('userDetails', { params: { userId: 'user-43' } });

    expect(router.getStats()).toEqual({ pathBuilds: 2 });
  });
});

describe('capstone package manifest', () => {
  it('defines dual-mode package entrypoints and prepack validation', () => {
    const packageJson = JSON.parse(
      readFileSync(resolve(process.cwd(), 'package.json'), 'utf8'),
    ) as {
      exports?: {
        '.': {
          import?: string;
          require?: string;
          types?: string;
        };
      };
      scripts?: {
        prepack?: string;
      };
    };

    expect(packageJson.exports?.['.']).toEqual({
      types: './dist/index.d.ts',
      import: './dist/index.js',
      require: './dist/index.cjs',
    });
    expect(packageJson.scripts?.prepack).toBe('npm run check && npm run build');
  });
});
