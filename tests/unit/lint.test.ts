import { ESLint } from 'eslint';

const REQUIRED_RULES = [
  '@typescript-eslint/no-explicit-any',
  '@typescript-eslint/no-floating-promises',
  '@typescript-eslint/no-unused-vars',
  '@typescript-eslint/consistent-type-imports',
  '@typescript-eslint/no-unnecessary-type-assertion',
  '@typescript-eslint/no-non-null-assertion',
];

function severity(entry: unknown): unknown {
  return Array.isArray(entry) ? entry[0] : entry;
}

describe('eslint.config.mjs', () => {
  it('turns on the required typescript-eslint rules as errors', async () => {
    const eslint = new ESLint({ cwd: process.cwd() });
    const config = (await eslint.calculateConfigForFile('src/index.ts')) as
      | { rules?: Record<string, unknown> }
      | undefined;
    const rules = config?.rules ?? {};
    for (const rule of REQUIRED_RULES) {
      expect([rule, severity(rules[rule])]).toEqual([rule, expect.toBeOneOf([2, 'error'])]);
    }
  }, 60_000);

  it('finds no problems in src/', async () => {
    const eslint = new ESLint({ cwd: process.cwd(), errorOnUnmatchedPattern: false });
    const results = await eslint.lintFiles(['src/**/*.ts']);
    const problems = results.flatMap((result) =>
      result.messages.map((m) => `${result.filePath.split(/[\/]/).pop()}:${m.line} ${m.ruleId ?? ''} ${m.message}`),
    );
    expect(results.length, 'ESLint linted no .ts files: eslint.config.mjs has no TypeScript setup yet').toBeGreaterThan(0);
    expect(problems).toEqual([]);
  }, 60_000);
});
