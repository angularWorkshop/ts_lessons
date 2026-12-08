import { z } from 'zod';

export type EnvSource = Record<string, string | undefined>;

export interface AppEnv {
  DATABASE_URL: string;
  PORT: number;
  NODE_ENV: 'development' | 'test' | 'production';
  ENABLE_CACHE: boolean;
}

// TODO: every variable arrives as a string; the schema should check it and turn it into the type from AppEnv.
export const envSchema = z.object({
  DATABASE_URL: z.string(),
  PORT: z.string(),
  NODE_ENV: z.enum(['development', 'test', 'production']),
  ENABLE_CACHE: z.enum(['true', 'false']),
});

export function parseEnv(source: EnvSource): AppEnv {
  // TODO: once the schema output matches AppEnv, the cast is not needed.
  return envSchema.parse(source) as unknown as AppEnv;
}

export function createEnv(source: EnvSource): AppEnv {
  return parseEnv(source);
}
