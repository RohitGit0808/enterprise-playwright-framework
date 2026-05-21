import { ENV } from '../config/environments';
import { IUser } from '../types';

export const USERS: Record<string, IUser> = {
  STANDARD: {
    username: ENV.users.standard.username,
    password: ENV.users.standard.password,
    role: 'standard',
  },
  LOCKED: {
    username: ENV.users.locked.username,
    password: ENV.users.locked.password,
    role: 'locked',
  },
  PROBLEM: {
    username: ENV.users.problem.username,
    password: ENV.users.problem.password,
    role: 'problem',
  },
  PERF_GLITCH: {
    username: ENV.users.perfGlitch.username,
    password: ENV.users.perfGlitch.password,
    role: 'perfGlitch',
  },
} as const;
