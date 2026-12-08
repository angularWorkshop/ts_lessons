import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { buildDashboardCards, renderDashboard } from '../../src/index';

const root = new URL('../..', import.meta.url);

function referencesOf(packageName: string): string[] {
  const path = new URL(`../../packages/${packageName}/tsconfig.json`, import.meta.url);
  const { config, error } = ts.parseConfigFileTextToJson('tsconfig.json', readFileSync(path, 'utf8'));

  expect(error, `packages/${packageName}/tsconfig.json must be valid JSON (comments allowed)`).toBeUndefined();

  const references = (config as { references?: { path: string }[] }).references ?? [];

  return references.map((reference) => reference.path.replace(/\\/g, '/').replace(/\/$/, '')).sort();
}

function runTsc(args: string[]): void {
  execFileSync(process.execPath, ['./node_modules/typescript/bin/tsc', ...args, '--pretty', 'false'], {
    cwd: root,
    stdio: 'pipe',
  });
}

// The same as the typecheck script: build the package graph, then check the tests against it.
function buildAllProjects(): string {
  try {
    runTsc(['-b', 'tsconfig.json', '--force']);
    runTsc(['-p', 'tsconfig.tests.json']);

    return '';
  } catch (error) {
    const { stdout, stderr } = error as { stdout?: Buffer; stderr?: Buffer };

    return `${stdout?.toString() ?? ''}${stderr?.toString() ?? ''}`.trim() || String(error);
  }
}

describe('project references', () => {
  it('core references shared', () => {
    expect(referencesOf('core')).toEqual(['../shared']);
  });

  it('web references core and shared', () => {
    expect(referencesOf('web')).toEqual(['../core', '../shared']);
  });

  it('shared stays at the bottom of the graph with no references', () => {
    expect(referencesOf('shared')).toEqual([]);
  });

  it('builds every project with tsc -b and type-checks the tests without errors', () => {
    expect(buildAllProjects()).toBe('');
  }, 60_000);
});

describe('typescript monorepo runtime', () => {
  it('builds dashboard cards via the shared and core packages', () => {
    expect(
      buildDashboardCards([
        {
          key: 'revenue',
          label: 'Revenue',
          value: 15320.4,
          unit: 'usd',
          delta: 12,
        },
        {
          key: 'orders',
          label: 'Orders',
          value: 48,
          unit: 'count',
          delta: -3,
        },
      ]),
    ).toEqual([
      {
        key: 'revenue',
        label: 'Revenue',
        formattedValue: '$15,320.40',
        trend: 'up',
      },
      {
        key: 'orders',
        label: 'Orders',
        formattedValue: '48',
        trend: 'down',
      },
    ]);
  });

  it('renders a dashboard summary from the web package', () => {
    expect(
      renderDashboard('Operations', [
        {
          key: 'refunds',
          label: 'Refunds',
          value: 3,
          unit: 'count',
          delta: 0,
        },
      ]),
    ).toBe('Operations\n- Refunds: 3 (steady)');
  });
});
