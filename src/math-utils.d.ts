// TODO: Describe the real library. Read math-utils.js: what each function
// takes and what it returns. Replace every `any` with a concrete type.
// Stats should list the fields that createStats actually returns.

export interface Stats {
  [key: string]: any;
}

export function add(a: any, b: any): any;
export function multiply(a: any, b: any): any;
export function clamp(value: any, min: any, max: any): any;
export function range(start: any, end: any, step?: any): any;
export function createStats(values: any): any;
