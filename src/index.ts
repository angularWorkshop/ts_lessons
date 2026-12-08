export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
};

// TODO: whoever creates a user does not know the id and the creation date yet.
export type CreateUserDto = User;

// TODO: an update carries only the fields that change.
export type UpdateUserDto = CreateUserDto;

export function createUser(input: CreateUserDto): User {
  // TODO: build the full user here: the id and the creation date are set by this function.
  return input;
}

export function updateUser(user: User, patch: UpdateUserDto): User {
  return {
    ...user,
    ...patch,
  };
}
