import { Stack, numberStack, stringStack } from '../../src/index';

describe('Stack', () => {
  it('returns items in LIFO order', () => {
    const stack = new Stack<number>();

    stack.push(10);
    stack.push(20);
    stack.push(30);

    expect(stack.pop()).toBe(30);
    expect(stack.pop()).toBe(20);
    expect(stack.pop()).toBe(10);
  });

  it('returns undefined from pop and peek on an empty stack', () => {
    const stack = new Stack<string>();

    expect(stack.peek()).toBeUndefined();
    expect(stack.pop()).toBeUndefined();
  });

  it('peek returns the last item without removing it', () => {
    const stack = new Stack<string>();
    stack.push('ts');
    stack.push('course');

    expect(stack.peek()).toBe('course');
    expect(stack.peek()).toBe('course');
    expect(stack.pop()).toBe('course');
    expect(stack.peek()).toBe('ts');
  });

  it('push returns the new number of items', () => {
    const stack = new Stack<number>();

    expect(stack.push(1)).toBe(1);
    expect(stack.push(2)).toBe(2);
  });

  it('exports two separate empty stacks', () => {
    expect(numberStack).toBeInstanceOf(Stack);
    expect(stringStack).toBeInstanceOf(Stack);
    expect(numberStack).not.toBe(stringStack);
    expect(numberStack.peek()).toBeUndefined();
    expect(stringStack.peek()).toBeUndefined();
  });
});
