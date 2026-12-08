import { expect, expectTypeOf, test } from 'vitest';
import {
  InMemoryRepository,
  type Product,
  type Repository,
  type User,
  productRepository,
  userRepository,
} from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts() {
  const userContract: Repository<User, string> = userRepository;
  const productContract: Repository<Product, number> = productRepository;
  void userContract;
  void productContract;

  expectTypeOf<Repository<User, string>['getById']>().returns.toEqualTypeOf<User | undefined>();
  expectTypeOf<Repository<User, string>['delete']>().returns.toEqualTypeOf<boolean>();
  expectTypeOf(userRepository.getById).returns.toEqualTypeOf<User | undefined>();
  expectTypeOf(productRepository.getById).returns.toEqualTypeOf<Product | undefined>();
  expectTypeOf(productRepository.delete).returns.toEqualTypeOf<boolean>();

  // @ts-expect-error Repository entities must include an id field.
  new InMemoryRepository<{ name: string }, string>();
  // @ts-expect-error The id field must have the ID type: Product ids are numbers.
  new InMemoryRepository<Product, string>();
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
