import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const env = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com/',
  // FIX: Change USERNAME to TEST_USERNAME to bypass Windows system variables
  username: process.env.TEST_USERNAME || 'standard_user', 
  password: process.env.TEST_PASSWORD || 'secret_sauce',
  invalidPassword: process.env.INVALID_PASSWORD || 'wrong_pass',
};
