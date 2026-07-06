import { env } from '../utils/env';

export interface User {
  username: string;
  password: string;
}

export const User = {
  validUser: {
    username: env.username,
    password: env.password,
  },

  invalidUser: {
    username: env.username,
    password: env.invalidPassword,
  },
};
