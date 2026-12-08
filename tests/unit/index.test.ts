import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { buildCourseLabel, getFirstTag } from '../../src/index';

type TsConfig = {
  compilerOptions?: {
    strict?: boolean;
    noUncheckedIndexedAccess?: boolean;
    rootDir?: string;
    outDir?: string;
  };
  include?: string[];
};

function loadConfig(): TsConfig {
  return JSON.parse(readFileSync(new URL('../../tsconfig.json', import.meta.url), 'utf8')) as TsConfig;
}

function normalizePath(value: string | undefined): string | undefined {
  return value?.replace(/\\/g, '/');
}

function cleanOutput(): void {
  rmSync(new URL('../../dist', import.meta.url), { recursive: true, force: true });
  rmSync(new URL('../../build', import.meta.url), { recursive: true, force: true });
}

function compileProject(): void {
  execFileSync(process.execPath, ['./node_modules/typescript/bin/tsc', '--project', 'tsconfig.json', '--pretty', 'false'], {
    cwd: new URL('../..', import.meta.url),
    stdio: 'pipe',
  });
}

const sampleStats = {
  title: 'TypeScript',
  lessonCount: 29,
  tags: ['types', 'tooling'],
};

describe('project tsconfig exercise', () => {
  afterEach(() => {
    cleanOutput();
  });

  it('keeps the runtime behavior intact', () => {
    expect(buildCourseLabel(sampleStats)).toBe('TypeScript (29 lessons)');
    expect(getFirstTag(sampleStats)).toBe('types');
    expect(getFirstTag({ ...sampleStats, tags: [] })).toBeUndefined();
  });

  it('enables strict mode', () => {
    expect(loadConfig().compilerOptions?.strict).toBe(true);
  });

  it('enables noUncheckedIndexedAccess', () => {
    expect(loadConfig().compilerOptions?.noUncheckedIndexedAccess).toBe(true);
  });

  it('takes sources from ./src and writes output to ./dist', () => {
    const options = loadConfig().compilerOptions;
    expect(normalizePath(options?.rootDir)).toBe('./src');
    expect(normalizePath(options?.outDir)).toBe('./dist');
  });

  it('includes only the source files', () => {
    expect(loadConfig().include).toEqual(['src/**/*.ts']);
  });

  it('compiles src/index.ts straight into dist/index.js', () => {
    cleanOutput();
    compileProject();

    expect(existsSync(new URL('../../dist/index.js', import.meta.url))).toBe(true);
    expect(existsSync(new URL('../../dist/src', import.meta.url))).toBe(false);
    expect(existsSync(new URL('../../dist/tests', import.meta.url))).toBe(false);
  });
});
