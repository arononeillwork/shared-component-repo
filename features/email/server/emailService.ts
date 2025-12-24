// Server-side EmailService - runs entirely on the backend

import { SESClient, SendRawEmailCommand } from '@aws-sdk/client-ses'
import { serverConfig } from '../../../../src/config/serverConfig'
import type { SendEmail, EmailAttachment } from '../emailModel'

class ServerEmailService {
  private sesClient: SESClient

  constructor() {
    const awsConfig = {
      region: serverConfig.aws.region as string,
      credentials: {
        accessKeyId: serverConfig.aws.accessKeyId as string,
        secretAccessKey: serverConfig.aws.secretAccessKey as string,
      },
    }

    this.sesClient = new SESClient(awsConfig)
  }

  /**
   * Create MIME email with optional attachments
   */
  private createMimeEmail(
    to: string[],
    subject: string,
    bodyText: string,
    attachments?: EmailAttachment[]
  ): string {
    const boundary = `----=_NextPart_${Date.now()}_${Math.random().toString(36)}`

    let mimeMessage = [
      `From: ${serverConfig.aws.ses.fromEmail}`,
      `To: ${to.join(', ')}`,
      `Subject: ${subject}`,
      'MIME-Version: 1.0',
      `Content-Type: multipart/mixed; boundary="${boundary}"`,
      '',
      `--${boundary}`,
      'Content-Type: text/html; charset=UTF-8',
      'Content-Transfer-Encoding: 7bit',
      '',
      bodyText,
      '',
    ].join('\r\n')

    // Add attachments if provided
    if (attachments && attachments.length > 0) {
      for (const attachment of attachments) {
        mimeMessage += [
          `--${boundary}`,
          `Content-Type: ${attachment.contentType}`,
          'Content-Transfer-Encoding: base64',
          `Content-Disposition: attachment; filename="${attachment.filename}"`,
          '',
          attachment.content.toString('base64'),
          '',
        ].join('\r\n')
      }
    }

    mimeMessage += `--${boundary}--\r\n`

    return mimeMessage
  }

  /**
   * Generic method to send any email
   */
  async sendEmail(emailData: SendEmail): Promise<void> {
    try {
      const mimeMessage = this.createMimeEmail(
        emailData.to,
        emailData.subject,
        emailData.body,
        emailData.attachments
      )

      await this.sendRawEmail(mimeMessage)

      console.log(`Email sent to: ${emailData.to.join(', ')}`)
    } catch (error) {
      console.error('Failed to send email:', error)
      throw error
    }
  }

  /**
   * Send email using SES
   */
  private async sendRawEmail(mimeMessage: string): Promise<void> {
    try {
      const command = new SendRawEmailCommand({
        RawMessage: {
          Data: Buffer.from(mimeMessage),
        },
      })

      await this.sesClient.send(command)
    } catch (error) {
      console.error('Error sending email via SES:', error)
      throw new Error(`Failed to send email: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }
}

export const emailService = new ServerEmailService()
