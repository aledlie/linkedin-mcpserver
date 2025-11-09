import { z } from 'zod'

export const envSchema = z.object({
  LINKEDIN_CLIENT_ID: z.string().min(1, { message: 'LINKEDIN_CLIENT_ID cannot be empty' }).optional(),
  LINKEDIN_CLIENT_SECRET: z.string().min(1, { message: 'LINKEDIN_CLIENT_SECRET cannot be empty' }).optional(),
  LINKEDIN_ACCESS_TOKEN: z.string().min(1, { message: 'LINKEDIN_ACCESS_TOKEN cannot be empty' }).optional(),
  LINKEDIN_REDIRECT_URI: z.string().url({ message: 'LINKEDIN_REDIRECT_URI must be a valid URL' }).optional().default('https://www.linkedin.com/developers/tools/oauth/redirect')
}).refine(
  (data) => data.LINKEDIN_ACCESS_TOKEN || (data.LINKEDIN_CLIENT_ID && data.LINKEDIN_CLIENT_SECRET),
  {
    message: 'Either LINKEDIN_ACCESS_TOKEN or both LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET must be provided'
  }
)
