// IronPay API Types
export interface IronPayCustomer {
  name: string
  email: string
  phone_number: string
  document: string
  street_name: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  zip_code: string
}

export interface IronPayCartItem {
  product_hash: string
  title: string
  cover: string | null
  price: number
  quantity: number
  operation_type: number
  tangible: boolean
}

export interface IronPayCardInfo {
  number: string
  holder_name: string
  exp_month: number
  exp_year: number
  cvv: string
}

export interface IronPayTracking {
  src?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
}

export interface CreateTransactionRequest {
  amount: number
  offer_hash: string
  payment_method: "credit_card" | "pix" | "billet"
  card?: IronPayCardInfo
  customer: IronPayCustomer
  cart: IronPayCartItem[]
  installments?: number
  expire_in_days?: number
  transaction_origin: string
  tracking?: IronPayTracking
  postback_url?: string
}

export interface IronPayTransactionResponse {
  success: boolean
  transaction_hash?: string
  status?: string
  payment_method?: string
  pix_qr_code?: string
  pix_code?: string
  boleto_url?: string
  boleto_barcode?: string
  message?: string
  error?: string
}
