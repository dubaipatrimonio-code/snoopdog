import { type NextRequest, NextResponse } from "next/server"

// Webhook endpoint to receive IronPay notifications
export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()

    console.log("[v0] IronPay webhook received:", payload)

    // Process webhook payload
    const { transaction_hash, status, amount, payment_method, paid_at } = payload

    // Here you would typically:
    // 1. Validate the webhook signature (if IronPay provides one)
    // 2. Update your database with the transaction status
    // 3. Send confirmation email to customer
    // 4. Trigger any post-payment actions

    switch (status) {
      case "paid":
        console.log(`[v0] Payment confirmed for transaction ${transaction_hash}`)
        // Handle successful payment
        break
      case "canceled":
        console.log(`[v0] Payment canceled for transaction ${transaction_hash}`)
        // Handle canceled payment
        break
      case "refunded":
        console.log(`[v0] Payment refunded for transaction ${transaction_hash}`)
        // Handle refunded payment
        break
      default:
        console.log(`[v0] Unknown status ${status} for transaction ${transaction_hash}`)
    }

    // Return 200 to acknowledge receipt
    return NextResponse.json({ received: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error processing IronPay webhook:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
