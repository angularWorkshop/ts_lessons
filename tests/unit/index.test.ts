import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { err, isErr, isOk, mapResult, ok, withDefault } from '../../src/index';

type PackageJson = {
  main?: string;
  module?: string;
  types?: string;
  files?: string[];
  exports?: Record<string, Record<string, string>>;
  scripts?: Record<string, string>;
};

function readPackageJson(): PackageJson {
  return JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as PackageJson;
}

function isPublished(files: string[], target: string): boolean {
  const path = target.replace(/^\.\//, '');

  return files.some((entry) => {
    const pattern = entry.replace(/^\.\//, '').replace(/\/$/, '');

    return path === pattern || path.startsWith(`${pattern}/`);
  });
}

describe('mini library runtime', () => {
  it('maps only the successful result branch', () => {
    expect(mapResult(ok(21), (value) => value * 2)).toEqual({
      ok: true,
      value: 42,
    });

    expect(mapResult(err('offline'), (value: number) => value * 2)).toEqual({
      ok: false,
      error: 'offline',
    });
  });

  it('narrows and unwraps result values', () => {
    const success = ok({ id: 'task-1' });
    const failure = err('missing');

    expect(isOk(success)).toBe(true);
    expect(isErr(failure)).toBe(true);
    expect(withDefault(success, { id: 'fallback' })).toEqual({ id: 'task-1' });
    expect(withDefault(failure, { id: 'fallback' })).toEqual({ id: 'fallback' });
  });
});

describe('package publishing manifest', () => {
  it('defines import, require and types entrypoints that match main, module and types', () => {
    const packageJson = readPackageJson();

    expect(packageJson.exports?.['.']).toEqual({
      types: './dist/index.d.ts',
      import: './dist/index.js',
      require: './dist/index.cjs',
    });
    expect(packageJson.main).toBe('./dist/index.cjs');
    expect(packageJson.module).toBe('./dist/index.js');
    expect(packageJson.types).toBe('./dist/index.d.ts');
  });

  it('publishes the entrypoints for import and require with their declarations, but not the sources', () => {
    const packageJson = readPackageJson();
    const files = packageJson.files ?? [];

    expect(packageJson.exports?.['.']?.require, 'exports has a require entrypoint').toBe('./dist/index.cjs');

    for (const target of ['./dist/index.js', './dist/index.cjs', './dist/index.d.ts', './dist/index.d.cts']) {
      expect(isPublished(files, target), `${target} must be covered by "files"`).toBe(true);
    }

    expect(isPublished(files, './src/index.ts')).toBe(false);
    expect(isPublished(files, './tests/unit/index.test.ts')).toBe(false);
  });

  it('runs checks first and the build second before pack', () => {
    const prepack = readPackageJson().scripts?.prepack ?? '';
    const check = prepack.indexOf('npm run check');
    const build = prepack.indexOf('npm run build');

    expect(check, 'prepack runs npm run check').toBeGreaterThanOrEqual(0);
    expect(build, 'prepack runs npm run build after the check').toBeGreaterThan(check);
    expect(prepack.slice(check, build)).toContain('&&');
  });
});
