# Exercise 13.1: Configuration via Record

## Task

1. `ConfigKey` is exactly `'apiUrl' | 'timeout' | 'debug'`.
2. `AppConfig` is `Record<ConfigKey, ConfigValue>`: every key is required, unknown keys are rejected.
3. `validateConfig(config)` returns `true` only if `apiUrl` is a non-empty string, `timeout` is a number `>= 0` and `debug` is a boolean.
4. A config without `debug`, a config with an extra `mode` key, and reading `config.port` must not compile.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
