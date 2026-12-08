// TODO: any string passes as an event name now. Build the names from the keys of T.
export type EventName<T> = string;

export class EventEmitter<T extends Record<string, unknown>> {
  private readonly listeners = new Map<string, Array<(value: unknown) => void>>();

  // TODO: on and emit accept any name and any value. Tie the value type to the event name.
  on(event: string, handler: (value: unknown) => void): void {
    const currentListeners = this.listeners.get(event) ?? [];
    currentListeners.push(handler);
    this.listeners.set(event, currentListeners);
  }

  emit(event: string, value: unknown): void {
    const currentListeners = this.listeners.get(event) ?? [];

    for (const listener of currentListeners) {
      listener(value);
    }
  }
}

export type ProfileEvents = {
  name: string;
  age: number;
  isOnline: boolean;
};
