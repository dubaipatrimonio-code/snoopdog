"use client"

import { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CreditCard, QrCode, Barcode, Check, Copy, Download, Loader2, Truck, Zap, Shield, Clock } from "lucide-react"
import Image from "next/image"
import QRCodeLib from "qrcode"
import type { CreateTransactionRequest, IronPayTransactionResponse } from "@/lib/ironpay-types"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const [timeLeft, setTimeLeft] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("checkout_timer_start")
      if (stored) {
        const startTime = Number.parseInt(stored)
        const elapsed = Math.floor((Date.now() - startTime) / 1000)
        const remaining = 15 * 60 - elapsed
        return remaining > 0 ? remaining : 0
      }
      const now = Date.now()
      localStorage.setItem("checkout_timer_start", now.toString())
      return 15 * 60
    }
    return 15 * 60
  })

  const [paymentResponse, setPaymentResponse] = useState<IronPayTransactionResponse | null>(null)
  const [qrCodeImage, setQrCodeImage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const [shippingInfo, setShippingInfo] = useState({
    name: "",
    phone: "",
    email: "",
    cep: "",
    address: "",
    number: "",
    city: "",
    state: "",
  })

  const [paymentMethod, setPaymentMethod] = useState("pix")
  const [cardInfo, setCardInfo] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  })
  const [installments, setInstallments] = useState(1)

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 10) {
      return numbers.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "")
    }
    return numbers.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3").replace(/-$/, "")
  }

  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    return numbers.replace(/(\d{5})(\d{0,3})/, "$1-$2").replace(/-$/, "")
  }

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    return numbers.replace(/(\d{4})(?=\d)/g, "$1 ").trim()
  }

  const formatExpiry = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 2) return numbers
    return numbers.replace(/(\d{2})(\d{0,2})/, "$1/$2")
  }

  useEffect(() => {
    if (step === 1) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            if (typeof window !== "undefined") {
              localStorage.removeItem("checkout_timer_start")
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [step])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior })
  }, [step])

  useEffect(() => {
    if (paymentResponse?.pix_code) {
      QRCodeLib.toDataURL(paymentResponse.pix_code, {
        width: 500,
        margin: 0,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      })
        .then((url) => {
          setQrCodeImage(url)
        })
        .catch((err) => {
          console.error("[v0] Error generating QR code:", err)
        })
    }
  }, [paymentResponse?.pix_code])

  const handleCepBlur = async () => {
    const cleanCep = shippingInfo.cep.replace(/\D/g, "")
    if (cleanCep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
        const data = await response.json()
        if (!data.erro) {
          setShippingInfo((prev) => ({
            ...prev,
            address: data.logradouro,
            city: data.localidade,
            state: data.uf,
          }))
          setFieldErrors((prev) => {
            const newErrors = { ...prev }
            delete newErrors.cep
            return newErrors
          })
        }
      } catch (error) {
        console.error("Erro ao buscar CEP:", error)
      }
    }
  }

  const validateField = (field: string, value: string) => {
    const newErrors = { ...fieldErrors }

    switch (field) {
      case "name":
        if (!value.trim()) {
          newErrors.name = "Nome é obrigatório"
        } else if (value.trim().split(" ").length < 2) {
          newErrors.name = "Digite nome e sobrenome"
        } else {
          delete newErrors.name
        }
        break
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!value.trim()) {
          newErrors.email = "Email é obrigatório"
        } else if (!emailRegex.test(value)) {
          newErrors.email = "Email inválido"
        } else {
          delete newErrors.email
        }
        break
      case "phone":
        const phoneNumbers = value.replace(/\D/g, "")
        if (!value.trim()) {
          newErrors.phone = "WhatsApp é obrigatório"
        } else if (phoneNumbers.length < 10) {
          newErrors.phone = "WhatsApp incompleto"
        } else {
          delete newErrors.phone
        }
        break
      case "cep":
        const cepNumbers = value.replace(/\D/g, "")
        if (!value.trim()) {
          newErrors.cep = "CEP é obrigatório"
        } else if (cepNumbers.length !== 8) {
          newErrors.cep = "CEP inválido"
        } else {
          delete newErrors.cep
        }
        break
      case "address":
        if (!value.trim()) {
          newErrors.address = "Endereço é obrigatório"
        } else {
          delete newErrors.address
        }
        break
      case "number":
        if (!value.trim()) {
          newErrors.number = "Número é obrigatório"
        } else {
          delete newErrors.number
        }
        break
      case "city":
        if (!value.trim()) {
          newErrors.city = "Cidade é obrigatória"
        } else {
          delete newErrors.city
        }
        break
      case "state":
        if (!value.trim()) {
          newErrors.state = "Estado é obrigatório"
        } else if (value.length !== 2) {
          newErrors.state = "Use sigla (ex: SP)"
        } else {
          delete newErrors.state
        }
        break
    }

    setFieldErrors(newErrors)
  }

  const handleContinue = () => {
    setError(null)

    // Validate all fields in step 1
    if (
      !shippingInfo.name ||
      !shippingInfo.email ||
      !shippingInfo.phone ||
      !shippingInfo.cep ||
      !shippingInfo.address ||
      !shippingInfo.number
    ) {
      setError("Preencha todos os campos para continuar")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(shippingInfo.email)) {
      setError("Email inválido")
      return
    }

    if (paymentMethod === "credit_card") {
      if (!cardInfo.number || !cardInfo.name || !cardInfo.expiry || !cardInfo.cvv) {
        setError("Preencha os dados do cartão")
        return
      }
    }

    handleFinishOrder()
  }

  const handleFinishOrder = async () => {
    setLoading(true)
    setError(null)

    try {
      const generateCPF = () => {
        const randomDigits = () => Math.floor(Math.random() * 10)
        const cpf = Array.from({ length: 9 }, randomDigits)

        let sum = 0
        for (let i = 0; i < 9; i++) {
          sum += cpf[i] * (10 - i)
        }
        let checkDigit1 = 11 - (sum % 11)
        if (checkDigit1 >= 10) checkDigit1 = 0
        cpf.push(checkDigit1)

        sum = 0
        for (let i = 0; i < 10; i++) {
          sum += cpf[i] * (11 - i)
        }
        let checkDigit2 = 11 - (sum % 11)
        if (checkDigit2 >= 10) checkDigit2 = 0
        cpf.push(checkDigit2)

        return cpf.join("")
      }

      const generateUniqueHash = (itemId: string, color?: string) => {
        const timestamp = Date.now()
        const random = Math.random().toString(36).substring(2, 8)
        return `parapele-${itemId}-${color || "default"}-${random}-${timestamp}`.toLowerCase()
      }

      const cartItems = items.map((item) => ({
        product_hash: generateUniqueHash(item.id, item.color),
        title: item.name,
        cover: item.image,
        price: Math.round(item.price * 100),
        quantity: item.quantity,
        operation_type: 1,
        tangible: false,
      }))

      const customer = {
        name: shippingInfo.name,
        email: shippingInfo.email,
        phone_number: shippingInfo.phone.replace(/\D/g, ""),
        document: generateCPF(),
        street_name: shippingInfo.address,
        number: shippingInfo.number,
        neighborhood: shippingInfo.city,
        city: shippingInfo.city,
        state: shippingInfo.state,
        zip_code: shippingInfo.cep.replace(/\D/g, ""),
      }

      const uniqueOfferHash = `parapele-offer-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`

      const transactionData: CreateTransactionRequest = {
        amount: Math.round(total * 100),
        offer_hash: uniqueOfferHash,
        payment_method: paymentMethod as "credit_card" | "pix" | "billet",
        customer,
        cart: cartItems,
        expire_in_days: 1,
        transaction_origin: "api",
        tracking: {
          utm_source: "website",
          utm_medium: "checkout",
        },
        postback_url: `${window.location.origin}/api/ironpay/webhook`,
      }

      if (paymentMethod === "credit_card") {
        const [expMonth, expYear] = cardInfo.expiry.split("/")
        transactionData.card = {
          number: cardInfo.number.replace(/\s/g, ""),
          holder_name: cardInfo.name,
          exp_month: Number.parseInt(expMonth),
          exp_year: Number.parseInt(`20${expYear}`),
          cvv: cardInfo.cvv,
        }
        transactionData.installments = installments
      }

      const response = await fetch("/api/ironpay/create-transaction", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(transactionData),
      })

      const result: IronPayTransactionResponse = await response.json()

      if (!result.success) {
        throw new Error(result.error || "Erro ao processar pagamento")
      }

      setPaymentResponse(result)

      if (paymentMethod === "credit_card") {
        if (result.status === "paid") {
          clearCart()
          setStep(2)
        } else {
          throw new Error("Pagamento não aprovado. Verifique os dados do cartão.")
        }
      } else {
        setStep(2)
      }
    } catch (err) {
      console.error("[v0] Error processing payment:", err)
      setError(err instanceof Error ? err.message : "Erro ao processar pagamento")
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const deliveryInfo = useMemo(() => {
    const today = new Date()
    const deliveryDate = new Date(today)
    deliveryDate.setDate(today.getDate() + 4)

    const weekdays = [
      "Domingo",
      "Segunda-feira",
      "Terça-feira",
      "Quarta-feira",
      "Quinta-feira",
      "Sexta-feira",
      "Sábado",
    ]
    const dayName = weekdays[deliveryDate.getDay()]
    const formattedDate = deliveryDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })

    return {
      date: formattedDate,
      dayName: dayName,
    }
  }, [])

  if (items.length === 0 && step !== 2) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Carrinho vazio</h2>
          <Button onClick={() => router.push("/")}>Voltar para loja</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-center">
            {step === 1 && "Finalizar Compra"}
            {step === 2 && paymentMethod === "credit_card" && "Pedido Confirmado"}
            {step === 2 && paymentMethod === "pix" && "Pagar com PIX"}
            {step === 2 && paymentMethod === "billet" && "Pagar com Boleto"}
          </h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-4 pb-32">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 mb-4 animate-in fade-in">
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-6 h-6 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-base">Checkout Rápido</p>
                  <p className="text-pink-100 text-sm">Pague e receba em 4 dias</p>
                </div>
                <div className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5 flex-shrink-0">
                  <Clock className="w-4 h-4" />
                  <span className="font-mono font-bold text-base">{formatTime(timeLeft)}</span>
                </div>
              </div>
              <div className="bg-white/20 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-white h-full transition-all duration-1000 ease-linear"
                  style={{ width: `${(timeLeft / (15 * 60)) * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <h3 className="font-bold mb-3">Seu Pedido</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={`${item.id}-${item.color}`} className="flex gap-3">
                    <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        {item.color} • Qtd: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">R$ {(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frete</span>
                  <span className="text-green-600 font-semibold">Grátis</span>
                </div>
                <div className="flex items-center justify-between bg-green-50 rounded-lg p-2">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-700 font-medium">Chega em 4 dias</span>
                  </div>
                  <span className="text-xs font-bold text-green-700">{deliveryInfo.date}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-bold text-lg">Total</span>
                  <span className="text-2xl font-bold text-pink-600">R$ {total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
              <h3 className="font-bold text-lg">Seus Dados</h3>

              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-sm font-semibold text-gray-900">
                  Nome Completo
                </Label>
                <Input
                  id="name"
                  value={shippingInfo.name}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, name: e.target.value })}
                  onBlur={(e) => validateField("name", e.target.value)}
                  placeholder="Seu nome completo"
                  className={`h-14 text-base transition-colors ${
                    fieldErrors.name
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                  }`}
                />
                {fieldErrors.name && <p className="text-xs text-red-600 mt-1">{fieldErrors.name}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-semibold text-gray-900">
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={shippingInfo.email}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                  onBlur={(e) => validateField("email", e.target.value)}
                  placeholder="seu@email.com"
                  className={`h-14 text-base transition-colors ${
                    fieldErrors.email
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                  }`}
                />
                {fieldErrors.email && <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-sm font-semibold text-gray-900">
                  WhatsApp
                </Label>
                <Input
                  id="phone"
                  value={shippingInfo.phone}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, phone: formatPhone(e.target.value) })}
                  onBlur={(e) => validateField("phone", e.target.value)}
                  placeholder="(00) 00000-0000"
                  maxLength={15}
                  className={`h-14 text-base transition-colors ${
                    fieldErrors.phone
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                  }`}
                />
                {fieldErrors.phone && <p className="text-xs text-red-600 mt-1">{fieldErrors.phone}</p>}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
              <h3 className="font-bold text-lg">Endereço de Entrega</h3>

              <div className="space-y-1.5">
                <Label htmlFor="cep" className="text-sm font-semibold text-gray-900">
                  CEP
                </Label>
                <Input
                  id="cep"
                  value={shippingInfo.cep}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, cep: formatCEP(e.target.value) })}
                  onBlur={(e) => {
                    validateField("cep", e.target.value)
                    handleCepBlur()
                  }}
                  placeholder="00000-000"
                  maxLength={9}
                  className={`h-14 text-base transition-colors ${
                    fieldErrors.cep
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                  }`}
                />
                {fieldErrors.cep && <p className="text-xs text-red-600 mt-1">{fieldErrors.cep}</p>}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label htmlFor="address" className="text-sm font-semibold text-gray-900">
                    Rua
                  </Label>
                  <Input
                    id="address"
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                    onBlur={(e) => validateField("address", e.target.value)}
                    placeholder="Seu endereço"
                    className={`h-14 text-base transition-colors ${
                      fieldErrors.address
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                    }`}
                  />
                  {fieldErrors.address && <p className="text-xs text-red-600 mt-1">{fieldErrors.address}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="number" className="text-sm font-semibold text-gray-900">
                    Nº
                  </Label>
                  <Input
                    id="number"
                    value={shippingInfo.number}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, number: e.target.value })}
                    onBlur={(e) => validateField("number", e.target.value)}
                    placeholder="123"
                    className={`h-14 text-base transition-colors ${
                      fieldErrors.number
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                    }`}
                  />
                  {fieldErrors.number && <p className="text-xs text-red-600 mt-1">{fieldErrors.number}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="city" className="text-sm font-semibold text-gray-900">
                    Cidade
                  </Label>
                  <Input
                    id="city"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    onBlur={(e) => validateField("city", e.target.value)}
                    placeholder="Sua cidade"
                    className={`h-14 text-base transition-colors ${
                      fieldErrors.city
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                    }`}
                  />
                  {fieldErrors.city && <p className="text-xs text-red-600 mt-1">{fieldErrors.city}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="state" className="text-sm font-semibold text-gray-900">
                    Estado
                  </Label>
                  <Input
                    id="state"
                    value={shippingInfo.state}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value.toUpperCase() })}
                    onBlur={(e) => validateField("state", e.target.value)}
                    placeholder="SP"
                    maxLength={2}
                    className={`h-14 text-base transition-colors ${
                      fieldErrors.state
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                    }`}
                  />
                  {fieldErrors.state && <p className="text-xs text-red-600 mt-1">{fieldErrors.state}</p>}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-lg mb-4">Como quer pagar?</h3>

              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                <label
                  htmlFor="pix"
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === "pix" ? "border-pink-500 bg-pink-50" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <RadioGroupItem value="pix" id="pix" className="flex-shrink-0" />
                  <div className="w-11 h-11 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <QrCode className="w-5 h-5 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-base">PIX</p>
                    <p className="text-sm text-gray-600">Aprovação na hora</p>
                  </div>
                </label>

                <label
                  htmlFor="credit_card"
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === "credit_card"
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <RadioGroupItem value="credit_card" id="credit_card" className="flex-shrink-0" />
                  <div className="w-11 h-11 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-base">Cartão de Crédito</p>
                    <p className="text-sm text-gray-600">Parcelamento até 12x</p>
                  </div>
                </label>

                <label
                  htmlFor="billet"
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === "billet" ? "border-pink-500 bg-pink-50" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <RadioGroupItem value="billet" id="billet" className="flex-shrink-0" />
                  <div className="w-11 h-11 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Barcode className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-base">Boleto</p>
                    <p className="text-sm text-gray-600">Vence em 1 dia útil</p>
                  </div>
                </label>
              </RadioGroup>

              {paymentMethod === "credit_card" && (
                <div className="mt-6 pt-6 border-t space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber" className="text-sm font-semibold">
                      Número do Cartão
                    </Label>
                    <Input
                      id="cardNumber"
                      value={cardInfo.number}
                      onChange={(e) => setCardInfo({ ...cardInfo, number: formatCardNumber(e.target.value) })}
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      className="h-14 text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardName" className="text-sm font-semibold">
                      Nome no Cartão
                    </Label>
                    <Input
                      id="cardName"
                      value={cardInfo.name}
                      onChange={(e) => setCardInfo({ ...cardInfo, name: e.target.value.toUpperCase() })}
                      placeholder="NOME COMPLETO"
                      className="h-14 text-base"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="expiry" className="text-sm font-semibold">
                        Validade
                      </Label>
                      <Input
                        id="expiry"
                        value={cardInfo.expiry}
                        onChange={(e) => setCardInfo({ ...cardInfo, expiry: formatExpiry(e.target.value) })}
                        placeholder="MM/AA"
                        maxLength={5}
                        className="h-14 text-base"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv" className="text-sm font-semibold">
                        CVV
                      </Label>
                      <Input
                        id="cvv"
                        value={cardInfo.cvv}
                        onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value.replace(/\D/g, "") })}
                        placeholder="123"
                        maxLength={4}
                        className="h-14 text-base"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="installments" className="text-sm font-semibold">
                      Parcelas
                    </Label>
                    <select
                      id="installments"
                      value={installments}
                      onChange={(e) => setInstallments(Number.parseInt(e.target.value))}
                      className="w-full h-14 px-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                        <option key={num} value={num}>
                          {num}x de R$ {(total / num).toFixed(2)} {num === 1 ? "à vista" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            {paymentMethod === "credit_card" && (
              <div className="text-center py-8">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in">
                  <Check className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold mb-3">Pedido Confirmado!</h2>
                <p className="text-gray-600 mb-2 text-lg">Pagamento aprovado com sucesso</p>
                <p className="text-sm text-gray-500 mb-8">Você receberá um e-mail com os detalhes</p>
                <Button onClick={() => router.push("/")} size="lg" className="w-full max-w-xs h-14 text-base">
                  Voltar para Loja
                </Button>
              </div>
            )}

            {paymentMethod === "pix" && paymentResponse && (
              <div className="-mx-4 -mt-4">
                {qrCodeImage && (
                  <div className="w-full bg-white flex items-center justify-center p-6">
                    <div className="w-full max-w-sm aspect-square">
                      <Image
                        src={qrCodeImage || "/placeholder.svg"}
                        alt="QR Code PIX"
                        width={500}
                        height={500}
                        className="w-full h-full object-contain"
                        unoptimized
                        priority
                      />
                    </div>
                  </div>
                )}

                <div className="px-4 py-2 bg-white text-center">
                  <p className="text-sm text-gray-600 mb-4">Escaneie o QR Code ou copie o código abaixo</p>
                </div>

                {paymentResponse.pix_code && (
                  <div className="px-4 py-4 bg-white">
                    <div className="max-w-sm mx-auto">
                      <Button
                        onClick={() => copyToClipboard(paymentResponse.pix_code!)}
                        size="lg"
                        className="w-full h-16 text-lg font-bold"
                      >
                        {copied ? (
                          <>
                            <Check className="w-6 h-6 mr-2" />
                            Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="w-6 h-6 mr-2" />
                            Copiar Código PIX
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )}

                <div className="px-4 pb-6">
                  <div className="max-w-sm mx-auto">
                    <Accordion type="single" collapsible className="bg-white rounded-xl border">
                      <AccordionItem value="instructions">
                        <AccordionTrigger className="px-4 py-4 text-left font-semibold">
                          Como pagar com PIX?
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <ol className="space-y-3 text-sm text-gray-700">
                            <li className="flex gap-3">
                              <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-xs font-bold">
                                1
                              </span>
                              <span>Copie o código PIX acima</span>
                            </li>
                            <li className="flex gap-3">
                              <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-xs font-bold">
                                2
                              </span>
                              <span>Abra o app do seu banco</span>
                            </li>
                            <li className="flex gap-3">
                              <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-xs font-bold">
                                3
                              </span>
                              <span>Cole o código e pague</span>
                            </li>
                            <li className="flex gap-3">
                              <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-xs font-bold">
                                4
                              </span>
                              <span>Pronto! Confirmação na hora</span>
                            </li>
                          </ol>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "billet" && paymentResponse && (
              <div className="text-center py-8">
                <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Barcode className="w-12 h-12 text-orange-600" />
                </div>
                <h2 className="text-3xl font-bold mb-3">Boleto Gerado</h2>
                <p className="text-gray-600 mb-8 text-lg">Pague até o vencimento</p>

                {paymentResponse.boleto_barcode && (
                  <div className="bg-white rounded-xl p-4 mb-6 max-w-md mx-auto">
                    <p className="text-xs text-gray-500 mb-2 font-semibold">Código de Barras</p>
                    <div className="bg-gray-50 p-3 rounded-lg border text-sm break-all mb-3 font-mono">
                      {paymentResponse.boleto_barcode}
                    </div>
                    <Button
                      onClick={() => copyToClipboard(paymentResponse.boleto_barcode!)}
                      variant="outline"
                      className="w-full h-12"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copiar Código
                    </Button>
                  </div>
                )}

                {paymentResponse.boleto_url && (
                  <Button
                    onClick={() => window.open(paymentResponse.boleto_url, "_blank")}
                    size="lg"
                    className="w-full max-w-xs mb-4 h-14"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Baixar Boleto PDF
                  </Button>
                )}

                <Button onClick={() => router.push("/")} variant="outline" size="lg" className="w-full max-w-xs h-14">
                  Voltar para Loja
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {step < 2 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-2xl z-50">
          <div className="max-w-2xl mx-auto p-3 sm:p-4">
            <Button
              onClick={handleContinue}
              disabled={loading}
              size="lg"
              className="w-full h-14 sm:h-16 text-base sm:text-lg font-bold shadow-lg mb-2 sm:mb-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" />
                  <span className="truncate">Processando...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span className="truncate">Finalizar - R$ {total.toFixed(2)}</span>
                </>
              )}
            </Button>
            <div className="flex items-center justify-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-gray-600 flex-wrap">
              <div className="flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 flex-shrink-0" />
                <span>Pagamento Seguro</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300 hidden sm:block" />
              <div className="flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 flex-shrink-0" />
                <span>Garantia 30 dias</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
