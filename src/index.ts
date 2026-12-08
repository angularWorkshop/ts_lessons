// TODO: each part describes one role of the record: complete the timestamps and the audit fields
export type Timestamped = {
  createdAt: Date;
};

export type Identifiable = {
  id: string;
};

export type Auditable = {
  createdBy: string;
};

// TODO: the entity must have the fields of all three parts at once
export type Entity = Timestamped;

export function createEntity(input: {
  id: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  updatedBy: string;
}): Entity {
  return {
    createdAt: input.createdAt,
  };
}
