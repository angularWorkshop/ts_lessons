// TODO: turn on the strict flags in tsconfig.json, save, and fix every error
// the compiler reports in this file.

// ---- Types ----

export interface User {
  id: string;
  name: string;
  email?: string;
}

export interface AppConfig {
  port: number;
  debug?: boolean;
  logLevel?: 'info' | 'warn' | 'error';
}

// ---- Functions ----

// TODO: fix what noImplicitAny reports here
export function formatUserName(user) {
  return (user.name as string).toUpperCase();
}

// TODO: fix what strictNullChecks reports here
export function getUserById(users: User[], id: string): string {
  const user = users.find((u) => u.id === id);
  return user.name;
}

// TODO: fix what noUncheckedIndexedAccess reports here
export function getFirstElement(items: string[]): string {
  return items[0];
}

// ---- Classes ----

// TODO: fix what strictPropertyInitialization reports here
export class ApiClient {
  baseUrl: string;

  request(path: string): string {
    return `${this.baseUrl}${path}`;
  }
}

// TODO: fix what noImplicitOverride reports in the subclass below
export class BaseLogger {
  log(msg: string): string {
    return `[LOG] ${msg}`;
  }
}

export class PrefixLogger extends BaseLogger {
  prefix: string;

  constructor(prefix: string) {
    super();
    this.prefix = prefix;
  }

  log(msg: string): string {
    return `[${this.prefix}] ${msg}`;
  }
}

// TODO: fix what exactOptionalPropertyTypes reports here
export function createConfig(port: number): AppConfig {
  return { port, debug: undefined };
}
