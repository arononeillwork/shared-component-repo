// Email API client for making HTTP requests to the backend email service

// import axios from 'axios'
// import type { CreateOrderRequest } from '../../orders/server/order/orderModel'
// import type { InvoiceData } from '../../orders/orders'
// import type { HttpApiResponse } from '../../../shared/lib/apiTypes'

// ToDo: Refactor this file

class EmailApiClient {
  private baseURL: string

  constructor() {
    // ToDo: Configure based on environment
    this.baseURL = import.meta.env.VITE_API_BASE_URL
  }

  // /**
  //  * Send order confirmation email via backend API
  //  */
  // async sendOrderConfirmationEmail(
  //   orderData: CreateOrderRequest,
  //   invoiceData: InvoiceData,
  //   orderReference?: string
  // ): Promise<void> {
  //   try {
  //     console.log('📧 Sending order confirmation email via backend API...')

  //     const response = await axios.post<HttpApiResponse<{ success: true }>>(
  //       `${this.baseURL}/email/order-confirmation`,
  //       {
  //         orderData,
  //         invoiceData,
  //         orderReference
  //       },
  //       {
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //         timeout: 30000, // 30 second timeout for email sending
  //       }
  //     )

  //     if (!response.data.success) {
  //       throw new Error(response.data.error || 'Failed to send email')
  //     }

  //     console.log('✅ Order confirmation email sent successfully')
  //   } catch (error) {
  //     console.error('❌ Failed to send order confirmation email:', error)

  //     if (axios.isAxiosError(error)) {
  //       if (error.response?.data?.error) {
  //         throw new Error(error.response.data.error)
  //       } else if (error.code === 'ECONNREFUSED') {
  //         throw new Error('Unable to connect to email service. Please try again later.')
  //       } else {
  //         throw new Error(`Network error: ${error.message}`)
  //       }
  //     }

  //     throw error instanceof Error ? error : new Error('Unknown error occurred')
  //   }
  // }
}

// Export singleton instance
export const emailApiClient = new EmailApiClient()
