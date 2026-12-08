import { expect, test } from 'vitest';
import { Circle, Rectangle, Shape, sumAreas } from '../../src/index';

const circleAreaMustBeNumber: number = new Circle(3).area();
const rectangleAreaMustBeNumber: number = new Rectangle(4, 5).area();
const totalAreaMustBeNumber: number = sumAreas([new Circle(1), new Rectangle(2, 3)]);

void circleAreaMustBeNumber;
void rectangleAreaMustBeNumber;
void totalAreaMustBeNumber;

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // @ts-expect-error Shape must stay abstract
  new Shape();

  // @ts-expect-error a concrete shape must implement area()
  class Triangle extends Shape {}
  void Triangle;

  // A readonly list of any shapes is accepted.
  const shapes: readonly Shape[] = [new Circle(1), new Rectangle(1, 2)];
  const total: number = sumAreas(shapes);
  void total;

  // @ts-expect-error radius is readonly
  new Circle(1).radius = 5;
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
