import 'dotenv/config';
import env from 'env-var';

export const envs = {
  ENV: env.get('ENV').default('dev'),
  PORT: env.get('PORT').required().asPortNumber(),
  MAILER_EMAIL: env.get('MAILER_EMAIL').asEmailString(),
  MAILER_SECRET_KEY: env.get('MAILER_SECRET_KEY').asString(),
};
