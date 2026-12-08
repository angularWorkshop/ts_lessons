import { filterUsersByStatus, Status, users } from '../../src/index';

describe('status enum exercise', () => {
  it('stores lowercase strings in the enum', () => {
    expect(Status.Active).toBe('active');
    expect(Status.Inactive).toBe('inactive');
    expect(Status.Pending).toBe('pending');
  });

  it('filters active users', () => {
    expect(filterUsersByStatus(users, Status.Active)).toEqual([{ id: 1, name: 'Max', status: Status.Active }]);
  });

  it('filters inactive users', () => {
    expect(filterUsersByStatus(users, Status.Inactive)).toEqual([{ id: 2, name: 'Anna', status: 'inactive' }]);
  });

  it('filters pending users', () => {
    expect(filterUsersByStatus(users, Status.Pending)).toEqual([{ id: 3, name: 'Leo', status: Status.Pending }]);
  });

  it('returns an empty array when nobody has the status', () => {
    expect(filterUsersByStatus([{ id: 1, name: 'Max', status: Status.Active }], Status.Pending)).toEqual([]);
    expect(filterUsersByStatus([], Status.Active)).toEqual([]);
  });
});
