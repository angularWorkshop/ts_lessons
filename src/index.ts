export type UserRecord = {
  id: number;
  name: string;
  status: string;
};

export const users: readonly UserRecord[] = [
  { id: 1, name: 'Max', status: 'active' },
  { id: 2, name: 'Anna', status: 'inactive' },
  { id: 3, name: 'Leo', status: 'pending' },
];

export function filterUsersByStatus(list: readonly UserRecord[], status: string): UserRecord[] {
  // TODO: any string passes as a status here; keep the allowed statuses in one place
  return list.filter((user: UserRecord) => user.status === status);
}
