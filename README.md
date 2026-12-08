# Exercise 26.1: compiler diagnostics and optimization

## Goal

Read the `--extendedDiagnostics` report of `tsc`, compare two builds and build a compiler profile for faster repeated builds.

## Task

1. `parseExtendedDiagnostics(report)`: counts as they are; `Memory used` from kilobytes to megabytes (divide by 1000, round to hundredths); the four times from seconds to milliseconds (multiply by 1000, round to a whole number). A missing line gives `0`.
2. `compareBuildRuns(cold, repeated)`: `savedMs` is the difference of `totalTimeMs`; `faster` is `true` only when `savedMs > 0`; `improvementPercent` is `savedMs` as a percent of the cold build, rounded to hundredths (`0` when the cold build took `0`).
3. `optimizeCompilerProfile(config)`: `incremental: true`; `tsBuildInfoFile` from the config or `'.tsbuildinfo'`; `include` keeps only `'src/**/*.ts'` and `'tests/**/*.ts'` (both by default); `exclude` is always `['dist', 'coverage', 'node_modules']`.

## Constraints

- no `any`
- keep the exported types

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
