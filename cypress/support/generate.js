import { faker } from '@faker-js/faker';

export default function generateUser() {
  const name = faker.internet.userName();
  const email = faker.internet.email();
  const password = Math.random().toString().slice(2, 6) + 'qwerty';

  return { name, email, password };
}
