import { z } from 'zod'

// Email schemas
export const EmailAttachmentSchema = z.object({
  filename: z.string(),
  content: z.instanceof(Buffer),
  contentType: z.string(),
})

export const SendEmailSchema = z.object({
  to: z.array(z.string()).min(1),
  subject: z.string(),
  body: z.string(),
  attachments: z.array(EmailAttachmentSchema).optional(),
})

export type EmailAttachment = z.infer<typeof EmailAttachmentSchema>
export type SendEmail = z.infer<typeof SendEmailSchema>