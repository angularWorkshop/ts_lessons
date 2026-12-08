// TODO: the class declares a type parameter T, but the storage and the methods do not use it yet.
export class Stack<T> {
  private readonly items: unknown[] = [];

  push(item: unknown): number {
    return this.items.push(item);
  }

  pop(): unknown {
    return this.items.pop();
  }

  peek(): unknown {
    return this.items[this.items.length - 1];
  }
}

// TODO: say which type each exported stack holds.
export const numberStack = new Stack<unknown>();
export const stringStack = new Stack<unknown>();
