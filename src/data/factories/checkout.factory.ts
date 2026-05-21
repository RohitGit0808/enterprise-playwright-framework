import { faker } from '@faker-js/faker';
import { ICheckoutInfo } from '../../types';

/** Builds valid checkout info objects — uses Faker for randomization */
export class CheckoutInfoFactory {
  static create(overrides: Partial<ICheckoutInfo> = {}): ICheckoutInfo {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      postalCode: faker.location.zipCode(),
      ...overrides,
    };
  }

  static createWithEmptyFirstName(): ICheckoutInfo {
    return { firstName: '', lastName: faker.person.lastName(), postalCode: faker.location.zipCode() };
  }

  static createWithEmptyLastName(): ICheckoutInfo {
    return { firstName: faker.person.firstName(), lastName: '', postalCode: faker.location.zipCode() };
  }

  static createWithEmptyPostalCode(): ICheckoutInfo {
    return { firstName: faker.person.firstName(), lastName: faker.person.lastName(), postalCode: '' };
  }

  static createUS(): ICheckoutInfo {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      postalCode: faker.location.zipCode({ state: 'NY' }),
    };
  }
}
