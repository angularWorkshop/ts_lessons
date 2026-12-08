import { expect, expectTypeOf, test } from 'vitest';
import { EventEmitter, type EventName, type ProfileEvents } from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts(emitter: EventEmitter<ProfileEvents>) {
  expectTypeOf<EventName<ProfileEvents>>().toEqualTypeOf<'onName' | 'onAge' | 'onIsOnline'>();
  expectTypeOf<EventName<{ saved: true }>>().toEqualTypeOf<'onSaved'>();

  emitter.on('onName', (value) => {
    expectTypeOf(value).toEqualTypeOf<string>();
  });
  emitter.on('onAge', (value) => {
    expectTypeOf(value).toEqualTypeOf<number>();
  });
  emitter.on('onIsOnline', (value) => {
    expectTypeOf(value).toEqualTypeOf<boolean>();
  });
  emitter.emit('onAge', 29);

  // @ts-expect-error invalid event names must be rejected.
  const invalidEventName: EventName<ProfileEvents> = 'nameChanged';
  void invalidEventName;

  // @ts-expect-error onName carries a string, not a number.
  emitter.emit('onName', 42);

  // @ts-expect-error a handler for onAge receives a number, not a string.
  emitter.on('onAge', (value: string) => value);

  // @ts-expect-error unknown events cannot be emitted.
  emitter.emit('onEmail', 'max@example.com');
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
