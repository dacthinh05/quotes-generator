import { z } from 'zod';

const EnvSchema = z.object({
  VITE_SUPABASE_URL: z.string().optional().default(''),
  VITE_SUPABASE_PUBLISHABLE_KEY: z.string().optional().default(''),
});

type Env = z.infer<typeof EnvSchema>;

function parseEnv(raw: any): Env & { isValid: boolean; errors?: string[] } {
  const parsed = EnvSchema.safeParse(raw);
  
  if (parsed.success) {
    const data = parsed.data;
    const isValid = !!(data.VITE_SUPABASE_URL && data.VITE_SUPABASE_PUBLISHABLE_KEY);
    return { ...data, isValid };
  }

  return {
    VITE_SUPABASE_URL: '',
    VITE_SUPABASE_PUBLISHABLE_KEY: '',
    isValid: false,
    errors: parsed.error.issues.map(i => `${i.path.join('.')}: ${i.message}`)
  };
}

export const env = parseEnv(import.meta.env);

if (!env.isValid) {
  console.error("Environment variables validation failed. The app might not work correctly.", env.errors);
}
