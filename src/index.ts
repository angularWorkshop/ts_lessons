// TODO: any string is a key now, so typos and missing keys go unnoticed.
export type ConfigKey = string;

export type ConfigValue = string | number | boolean;

export type AppConfig = Partial<Record<ConfigKey, ConfigValue>>;

// TODO: the types say what kind of value may be there, but not whether it makes sense.
export function validateConfig(config: AppConfig): boolean {
  return Object.values(config).every((value) => value !== null && value !== undefined);
}
