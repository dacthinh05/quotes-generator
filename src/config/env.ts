import { z } from 'zod';

const EnvSchema = z.object({
  VITE_SUPABASE_URL: z.string().min(1),
  VITE_SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
});

type Env = z.infer<typeof EnvSchema>;

function parseEnv(raw: unknown): Env {
  const parsed = EnvSchema.safeParse(raw);
  if (parsed.success) {
    return parsed.data;
  }

  const issues = parsed.error.issues
    .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
    .join('\n');

  throw new Error(`Invalid environment variables:\n${issues}`);
}

export const env = parseEnv(import.meta.env);
