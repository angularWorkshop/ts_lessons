import { expect, expectTypeOf, test } from 'vitest';
import { createEntity, type Auditable, type Entity, type Identifiable, type Timestamped } from '../../src/index';

type ExpectedEntity = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
};

const createdEntityMustMatchExpectedShape: ExpectedEntity = createEntity({
  id: 'entity-2',
  createdBy: 'max',
  createdAt: new Date('2026-01-01T10:00:00.000Z'),
  updatedAt: new Date('2026-01-02T10:00:00.000Z'),
  updatedBy: 'anna',
});

void createdEntityMustMatchExpectedShape;

expectTypeOf<Timestamped>().toEqualTypeOf<{ createdAt: Date; updatedAt: Date }>();
expectTypeOf<Identifiable>().toEqualTypeOf<{ id: string }>();
expectTypeOf<Auditable>().toEqualTypeOf<{ createdBy: string; updatedBy: string }>();
expectTypeOf<Entity>().branded.toEqualTypeOf<ExpectedEntity>();

// Never called: only the compiler reads these lines.
function entityContracts(entity: Entity) {
  const timestamps: Timestamped = entity;
  const identity: Identifiable = entity;
  const audit: Auditable = entity;
  void timestamps;
  void identity;
  void audit;

  const date = new Date('2026-01-01T10:00:00.000Z');
  // @ts-expect-error an entity without updatedBy is not an Entity
  const withoutUpdatedBy: Entity = { id: 'entity-3', createdAt: date, updatedAt: date, createdBy: 'max' };
  // @ts-expect-error an entity without id is not an Entity
  const withoutId: Entity = { createdAt: date, updatedAt: date, createdBy: 'max', updatedBy: 'anna' };
  void withoutUpdatedBy;
  void withoutId;
}

void entityContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
