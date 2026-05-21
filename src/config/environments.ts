import * as dotenv from 'dotenv';
import * as path from 'path';

type Environment = 'staging' | 'production';

const environment = (process.env.TEST_ENV ?? 'staging') as Environment;
dotenv.config({ path: path.resolve(process.cwd(), `.env.${environment}`) });
dotenv.config({ path: path.resolve(process.cwd(), '.env'), override: false });

export interface IEnvironmentConfig {
  readonly name: Environment;
  readonly baseUrl: string;
  readonly apiBaseUrl: string;
  readonly users: IUsers;
}

export interface IUsers {
  readonly standard: ICredentials;
  readonly locked: ICredentials;
  readonly problem: ICredentials;
  readonly perfGlitch: ICredentials;
}

export interface ICredentials {
  readonly username: string;
  readonly password: string;
}

const password = process.env.TEST_PASSWORD ?? 'secret_sauce';

const ENVIRONMENTS: Record<Environment, IEnvironmentConfig> = {
  staging: {
    name: 'staging',
    baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    apiBaseUrl: process.env.API_BASE_URL ?? 'https://www.saucedemo.com',
    users: {
      standard: { username: process.env.STANDARD_USER ?? 'standard_user', password },
      locked: { username: process.env.LOCKED_USER ?? 'locked_out_user', password },
      problem: { username: process.env.PROBLEM_USER ?? 'problem_user', password },
      perfGlitch: { username: process.env.PERF_GLITCH_USER ?? 'performance_glitch_user', password },
    },
  },
  production: {
    name: 'production',
    baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    apiBaseUrl: process.env.API_BASE_URL ?? 'https://www.saucedemo.com',
    users: {
      standard: { username: process.env.STANDARD_USER ?? 'standard_user', password },
      locked: { username: process.env.LOCKED_USER ?? 'locked_out_user', password },
      problem: { username: process.env.PROBLEM_USER ?? 'problem_user', password },
      perfGlitch: { username: process.env.PERF_GLITCH_USER ?? 'performance_glitch_user', password },
    },
  },
};

export const ENV: IEnvironmentConfig = ENVIRONMENTS[environment];
