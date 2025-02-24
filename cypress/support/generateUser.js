import { faker } from '@faker-js/faker';

const generateUser = () => {
  return {
    username: faker.internet.userName(),
    email: faker.internet.email(),
    password: faker.internet.password()
  };
};

export default generateUser;
