import { expect, test } from 'vitest';
import { assertNever, describeEvent, type AppEvent } from '../../src/index';

const describeEventMustReturnString: string = describeEvent({ type: 'click', x: 1, y: 2 });
const assertNeverMustAcceptNever: (value: never) => never = assertNever;
const eventUnionMustStayTyped: AppEvent = { type: 'keypress', key: 'Escape' };

void describeEventMustReturnString;
void assertNeverMustAcceptNever;
void eventUnionMustStayTyped;

// Never called: only the compiler reads these lines.
function exhaustivenessContracts(event: AppEvent) {
  // @ts-expect-error assertNever accepts only never
  assertNever('x');

  switch (event.type) {
    case 'click':
    case 'scroll':
      return;
    default:
      // @ts-expect-error keypress is not handled, so the event is not never here
      assertNever(event);
  }
}

// @ts-expect-error a keypress event needs a key
const keypressWithoutKey: AppEvent = { type: 'keypress' };

void exhaustivenessContracts;
void keypressWithoutKey;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
