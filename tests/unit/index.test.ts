import { describe, expect, it } from 'vitest';
import {
  compareBuildRuns,
  optimizeCompilerProfile,
  parseExtendedDiagnostics,
  type CompilerDiagnostics,
} from '../../src/index';

const coldBuildReport = `Files:                         121
Lines of Library:            40212
Identifiers:                 61234
Symbols:                     48210
Types:                       22654
Instantiations:               3450
Memory used:                87542K
Parse time:                  0.82
Bind time:                   0.39
Check time:                  1.74
Total time:                  3.28`;

const repeatedBuildReport = `Files:                         121
Lines of Library:            40212
Identifiers:                 61234
Symbols:                     48210
Types:                       22654
Instantiations:               3450
Memory used:                61200K
Parse time:                  0.24
Bind time:                   0.08
Check time:                  0.61
Total time:                  1.17`;

function withTotalTime(totalTimeMs: number): CompilerDiagnostics {
  return {
    files: 1,
    lines: 1,
    identifiers: 1,
    symbols: 1,
    types: 1,
    instantiations: 1,
    memoryUsedMb: 1,
    parseTimeMs: 1,
    bindTimeMs: 1,
    checkTimeMs: 1,
    totalTimeMs,
  };
}

describe('parseExtendedDiagnostics', () => {
  it('extracts numeric metrics from a diagnostics report', () => {
    expect(parseExtendedDiagnostics(coldBuildReport)).toEqual({
      files: 121,
      lines: 40212,
      identifiers: 61234,
      symbols: 48210,
      types: 22654,
      instantiations: 3450,
      memoryUsedMb: 87.54,
      parseTimeMs: 820,
      bindTimeMs: 390,
      checkTimeMs: 1740,
      totalTimeMs: 3280,
    });
  });

  it('rounds memory to hundredths, times to whole milliseconds, and uses 0 for missing lines', () => {
    expect(parseExtendedDiagnostics('Memory used: 1234K\nTotal time: 0.1234')).toEqual({
      files: 0,
      lines: 0,
      identifiers: 0,
      symbols: 0,
      types: 0,
      instantiations: 0,
      memoryUsedMb: 1.23,
      parseTimeMs: 0,
      bindTimeMs: 0,
      checkTimeMs: 0,
      totalTimeMs: 123,
    });
  });
});

describe('compareBuildRuns', () => {
  it('reports repeated build improvement', () => {
    const cold = parseExtendedDiagnostics(coldBuildReport);
    const repeated = parseExtendedDiagnostics(repeatedBuildReport);

    expect(compareBuildRuns(cold, repeated)).toEqual({
      savedMs: 2110,
      faster: true,
      improvementPercent: 64.33,
    });
  });

  it('is not faster when the repeated build takes the same time or longer', () => {
    expect(compareBuildRuns(withTotalTime(1000), withTotalTime(1000))).toEqual({
      savedMs: 0,
      faster: false,
      improvementPercent: 0,
    });
    expect(compareBuildRuns(withTotalTime(1000), withTotalTime(1500))).toEqual({
      savedMs: -500,
      faster: false,
      improvementPercent: -50,
    });
    expect(compareBuildRuns(withTotalTime(0), withTotalTime(0)).improvementPercent).toBe(0);
  });
});

describe('optimizeCompilerProfile', () => {
  it('enables incremental compilation and narrows include/exclude', () => {
    expect(
      optimizeCompilerProfile({
        include: ['src/**/*.ts', 'tests/**/*.ts', 'scripts/**/*.ts'],
      }),
    ).toEqual({
      incremental: true,
      tsBuildInfoFile: '.tsbuildinfo',
      include: ['src/**/*.ts', 'tests/**/*.ts'],
      exclude: ['dist', 'coverage', 'node_modules'],
    });
  });

  it('keeps a custom tsBuildInfoFile, fills the default include and replaces exclude', () => {
    expect(
      optimizeCompilerProfile({
        incremental: false,
        tsBuildInfoFile: 'cache/app.tsbuildinfo',
        exclude: ['build'],
      }),
    ).toEqual({
      incremental: true,
      tsBuildInfoFile: 'cache/app.tsbuildinfo',
      include: ['src/**/*.ts', 'tests/**/*.ts'],
      exclude: ['dist', 'coverage', 'node_modules'],
    });
  });
});
