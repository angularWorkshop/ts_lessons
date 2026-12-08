import { Circle, Rectangle, Shape, sumAreas } from '../../src/index';

describe('abstract shape exercise', () => {
  it('calculates the area of a circle', () => {
    expect(new Circle(2).area()).toBeCloseTo(Math.PI * 4);
  });

  it('calculates the area of a rectangle', () => {
    expect(new Rectangle(3, 4).area()).toBe(12);
    expect(new Rectangle(0, 5).area()).toBe(0);
  });

  it('makes every concrete shape a Shape', () => {
    expect(new Circle(1)).toBeInstanceOf(Shape);
    expect(new Rectangle(1, 1)).toBeInstanceOf(Shape);
  });

  it('sums areas for multiple shapes and returns 0 for none', () => {
    expect(sumAreas([new Circle(1), new Rectangle(2, 5)])).toBeCloseTo(Math.PI + 10);
    expect(sumAreas([])).toBe(0);
  });
});
