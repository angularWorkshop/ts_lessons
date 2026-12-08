import { EventEmitter, type ProfileEvents } from '../../src/index';

describe('EventEmitter', () => {
  it('notifies every handler of the emitted event and only of that event', () => {
    const emitter = new EventEmitter<ProfileEvents>();
    const receivedValues: unknown[] = [];

    emitter.on('onName', (value) => {
      receivedValues.push(value);
    });
    emitter.on('onName', (value) => {
      receivedValues.push(`second:${value}`);
    });
    emitter.on('onAge', (value) => {
      receivedValues.push(value);
    });

    emitter.emit('onName', 'Max');
    emitter.emit('onAge', 29);
    emitter.emit('onIsOnline', true);

    expect(receivedValues).toEqual(['Max', 'second:Max', 29]);
  });
});
