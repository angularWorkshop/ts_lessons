import { describeEvent, type AppEvent } from '../../src/index';

describe('discriminated union exercise', () => {
  it('describes keypress events', () => {
    expect(describeEvent({ type: 'keypress', key: 'Enter' })).toBe('Key pressed: Enter');
  });

  it('describes every event type of the union', () => {
    const events: AppEvent[] = [
      { type: 'click', x: 10, y: 20 },
      { type: 'scroll', offsetY: 120 },
      { type: 'keypress', key: 'Escape' },
    ];

    expect(events.map(describeEvent)).toEqual(['Click at 10:20', 'Scroll to 120', 'Key pressed: Escape']);
  });
});
