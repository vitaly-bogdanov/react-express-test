import { config as loadEnv } from 'dotenv';
import { z } from 'zod';

loadEnv({ quiet: true });

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  JOB_URL_DELAY_MAX_MS: z.coerce.number().int().min(0).default(10_000),
  CORS_ORIGINS: z
    .string()
    .transform((value) =>
      value
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
    )
    .pipe(z.array(z.url()).min(1)),
});

const env = envSchema.parse(process.env);

const envConfig = {
  isDev: env.NODE_ENV === 'development',
  port: env.PORT,
  cors: {
    origins: env.CORS_ORIGINS,
  },
  jobs: {
    urlCheckDelayMaxMs: env.JOB_URL_DELAY_MAX_MS,
  },
} as const;

export { envConfig };
