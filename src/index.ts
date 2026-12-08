export function buildSession(userId: string, role: 'student' | 'mentor') {
  return {
    userId,
    role,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
  };
}

// TODO: this type is copied by hand and has already drifted from what buildSession returns.
export type Session = {
  userId: string;
  role: string;
  createdAt: string;
};

export function runAction(action: string, retries: number): string {
  return `${action}:${retries}`;
}

// TODO: the tuple repeats runAction's parameters by hand.
export function logAction(args: [string, number]): string {
  return runAction(args[0], args[1]);
}

export async function fetchCourseMeta() {
  return {
    title: 'TypeScript',
    lessons: 29,
  };
}

// TODO: describe the data fetchCourseMeta resolves with, not the promise, and derive it from the function.
export type CourseMeta = Promise<{
  title: string;
  lessons: number;
}>;
