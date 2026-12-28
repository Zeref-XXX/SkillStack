import { betterAuth } from 'better-auth/minimal';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { getDatabase } from './database.js';

let instance;

export function authConfigured() {
  return Boolean(process.env.MONGODB_URI && process.env.BETTER_AUTH_SECRET?.length >= 32 && process.env.BETTER_AUTH_URL);
}

export async function getAuth() {
  if (!authConfigured()) throw new Error('MongoDB authentication is not configured');
  if (!instance) {
    const { database, client } = await getDatabase();
    instance = betterAuth({
      appName: 'SkillStack',
      database: mongodbAdapter(database, { client }),
      baseURL: process.env.BETTER_AUTH_URL,
      secret: process.env.BETTER_AUTH_SECRET,
      emailAndPassword: { enabled: true, minPasswordLength: 12, maxPasswordLength: 128 },
      session: { expiresIn: 60 * 60 * 24 * 7 },
      rateLimit: {
        enabled: true,
        storage: 'database',
        window: 60,
        max: 100,
        customRules: {
          '/sign-in/email': { window: 60, max: 10 },
          '/sign-up/email': { window: 60, max: 5 }
        }
      },
      advanced: {
        ipAddress: { ipAddressHeaders: process.env.VERCEL ? ['x-vercel-forwarded-for'] : ['x-compass-client-ip'] }
      },
      logger: {
        level: 'error',
        log: (level) => console.error(`SkillStack authentication reported a ${level}; check service configuration and database availability.`)
      }
    });
  }
  return instance;
}
