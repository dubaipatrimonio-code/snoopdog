import { type NextRequest, NextResponse } from "next/server"

const IRONPAY_API_URL = "https://api.ironpayapp.com.br/api/public/v1"
const IRONPAY_API_TOKEN = process.env.IRONPAY_API_TOKEN

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const transactionHash = searchParams.get("hash")

    if (!transactionHash) {
      return NextResponse.json({ success: false, error: "Transaction hash é obrigatório" }, { status: 400 })
    }

    if (!IRONPAY_API_TOKEN) {
      return NextResponse.json({ success: false, error: "IronPay API token não configurado" }, { status: 500 })
    }

    const response = await fetch(`${IRONPAY_API_URL}/transactions/${transactionHash}?api_token=${IRONPAY_API_TOKEN}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ success: false, error: "Erro ao consultar transação" }, { status: response.status })
    }

    return NextResponse.json({
      success: true,
      transaction: data,
    })
  } catch (error) {
    console.error("[v0] Error checking transaction status:", error)
    return NextResponse.json({ success: false, error: "Erro ao consultar status" }, { status: 500 })
  }
}
