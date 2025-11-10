import { type NextRequest, NextResponse } from "next/server"
import type { CreateTransactionRequest, IronPayTransactionResponse } from "@/lib/ironpay-types"

const IRONPAY_API_URL = "https://api.ironpayapp.com.br/api/public/v1"
const IRONPAY_API_TOKEN = process.env.IRONPAY_API_TOKEN

export async function POST(request: NextRequest) {
  try {
    if (!IRONPAY_API_TOKEN) {
      return NextResponse.json({ success: false, error: "IronPay API token não configurado" }, { status: 500 })
    }

    const body: CreateTransactionRequest = await request.json()

    // Validate required fields
    if (!body.amount || !body.payment_method || !body.customer || !body.cart) {
      return NextResponse.json({ success: false, error: "Dados obrigatórios ausentes" }, { status: 400 })
    }

    if (!body.installments) {
      body.installments = 1
    }

    // Make request to IronPay API
    const response = await fetch(`${IRONPAY_API_URL}/transactions?api_token=${IRONPAY_API_TOKEN}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error("[v0] IronPay API error:", data)
      return NextResponse.json(
        {
          success: false,
          error: data.message || "Erro ao processar pagamento",
          details: data,
        },
        { status: response.status },
      )
    }

    console.log("[v0] IronPay transaction created:", data)

    // Return formatted response
    const result: IronPayTransactionResponse = {
      success: true,
      transaction_hash: data.hash || data.transaction_hash,
      status: data.payment_status || data.status,
      payment_method: body.payment_method,
      // PIX data is nested in data.pix object
      pix_qr_code: data.pix?.pix_qr_code || data.pix_qr_code,
      pix_code: data.pix?.pix_qr_code || data.pix_code, // Use pix_qr_code as the code to copy
      // Boleto data is nested in data.billet object
      boleto_url: data.billet?.billet_url || data.boleto_url,
      boleto_barcode: data.billet?.digitable_line || data.boleto_barcode,
      message: "Transação criada com sucesso",
    }

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating IronPay transaction:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Erro interno ao processar pagamento",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
