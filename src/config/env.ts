import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_DEFAULT_LOCALE: z.enum(["en", "bn"]).default("en"),
  USE_MOCK_DATA: z
    .enum(["true", "false"])
    .default("true")
    .transform((val) => val === "true"),
  NEXT_PUBLIC_USE_MOCK_PRODUCT: z
    .enum(["true", "false"])
    .optional()
    .transform((val) => (val !== undefined ? val === "true" : undefined)),
  NEXT_PUBLIC_USE_MOCK_COURSE: z
    .enum(["true", "false"])
    .optional()
    .transform((val) => (val !== undefined ? val === "true" : undefined)),
  NEXT_PUBLIC_API_BASE_URL: z
    .string()
    .url()
    .default("http://localhost:5000/api/v1"),
  /** EmailJS credentials — SAE registrations are emailed straight from the browser (public key only, never the private key) */
  NEXT_PUBLIC_EMAILJS_SERVICE_ID: z.string().optional(),
  NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: z.string().optional(),
  NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: z.string().optional(),
});

const parseEnv = () => {
  const parsed = envSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_DEFAULT_LOCALE: process.env.NEXT_PUBLIC_DEFAULT_LOCALE,
    USE_MOCK_DATA: process.env.USE_MOCK_DATA,
    NEXT_PUBLIC_USE_MOCK_PRODUCT: process.env.NEXT_PUBLIC_USE_MOCK_PRODUCT,
    NEXT_PUBLIC_USE_MOCK_COURSE: process.env.NEXT_PUBLIC_USE_MOCK_COURSE,
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_EMAILJS_SERVICE_ID: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
  });

  if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors);
    throw new Error(
      `Invalid environment configuration. Please inspect your .env file.\n${JSON.stringify(
        parsed.error.flatten().fieldErrors,
        null,
        2,
      )}`,
    );
  }

  return parsed.data;
};

export const env = parseEnv();
export type Env = z.infer<typeof envSchema>;
