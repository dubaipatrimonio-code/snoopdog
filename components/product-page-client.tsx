"use client"

import { AccordionTrigger } from "@/components/ui/accordion"

import type React from "react"
import { useRouter } from "next/navigation"
import { useState, useMemo, useRef, useEffect } from "react"
import { useCart } from "@/lib/cart-context"
import {
  Star,
  Truck,
  Shield,
  RotateCcw,
  Plus,
  Minus,
  ThumbsUp,
  Award,
  Flame,
  Store,
  MessageCircle,
  CheckCircle,
  Play,
  Eye,
  Package,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ReviewsPopup } from "@/components/reviews-popup"
import { ResultsPopup } from "@/components/results-popup"

interface Product {
  id: string
  name: string
  price: number
  originalPrice: number
  image: string
  images: string[]
  rating: number
  sold: number
  discount: number
  freeShipping: boolean
  lowStock?: boolean
  description: string
  features: string[]
  colorVariants?: {
    name: string
    image: string
    images: string[]
  }[]
}

interface Review {
  id: string
  userName: string
  rating: number
  date: string
  comment: string
  images?: string[]
  verified: boolean
  purchaseDate?: string
  deliveryDate?: string
  resultPhotos?: {
    before: string
    after: string
    label?: string
  }
  sellerReply?: string
}

interface ProductPageClientProps {
  product: Product
  reviews: Review[]
  relatedProducts: Product[]
}

export function ProductPageClient({ product, reviews, relatedProducts }: ProductPageClientProps) {
  const router = useRouter()
  const { addItem } = useCart()

  const [selectedColor, setSelectedColor] = useState<number | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const [showAllReviews, setShowAllReviews] = useState(false)
  const [isReviewsPopupOpen, setIsReviewsPopupOpen] = useState(false)
  const [selectedReview, setSelectedReview] = useState<Review | null>(null)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [selectedVideoForModal, setSelectedVideoForModal] = useState<number | null>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const modalVideoRef = useRef<HTMLVideoElement>(null)

  const [currentResultIndex, setCurrentResultIndex] = useState(0)
  const [selectedResultImage, setSelectedResultImage] = useState<string | null>(null)

  const [selectedReviewImage, setSelectedReviewImage] = useState<string | null>(null)
  const [selectedReviewVideo, setSelectedReviewVideo] = useState<string | null>(null)
  const reviewVideoRef = useRef<HTMLVideoElement>(null)

  const [zoomedImage, setZoomedImage] = useState<string | null>(null)
  const [zoomedImageIndex, setZoomedImageIndex] = useState(0)

  const [showExitPopup, setShowExitPopup] = useState(false)
  const [exitPopupDismissed, setExitPopupDismissed] = useState(false)

  const productVideos = ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ssstik.io_%40toledox00_1762642913557-VtSLGuSa4rImyJHsfTSPOFiUwrr7kf.mp4", "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ssstik.io_%40arturnodarii_1762642924761%20%281%29-S9kmqKsKo8iQr1QPZv1N6yNxoBydKY.mp4", "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ssstik.io_%40lafernandesss_1762642727650-81Uitwpsixvcm3sVYpD3xxIu3aN5qT.mp4"]

  const resultImages = [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ggmqbVUDQ7VTemqQgfMcFjamfK2Aj4.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-KFYnPFtIDdzkgZEzY6tMSMDz41EKJg.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-80Mni6pzUMru8S8e9aH19Ose2ubBsm.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-g66oi3MSDwLKBGiPvAdYbRv8tpnnIA.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-V1LjSNCbkyBm96dTMbyKP4dh2LJ1Qc.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xqhYMlYtkBzyN3w1Z6CqhfEBum7Dxb.png",
  ]

  const [viewingCount, setViewingCount] = useState(47)

  useEffect(() => {
    const interval = setInterval(() => {
      setViewingCount((prev) => Math.max(30, Math.min(80, prev + Math.floor(Math.random() * 7) - 3)))
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const [timeLeft, setTimeLeft] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("discount_timer_start")
      if (stored) {
        const startTime = Number.parseInt(stored)
        const elapsed = Math.floor((Date.now() - startTime) / 1000)
        const remaining = 15 * 60 - elapsed
        return remaining > 0 ? remaining : 0
      }
      const now = Date.now()
      localStorage.setItem("discount_timer_start", now.toString())
      return 15 * 60
    }
    return 15 * 60
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          if (typeof window !== "undefined") {
            localStorage.removeItem("discount_timer_start")
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return

    const dismissed = sessionStorage.getItem("exit_popup_dismissed")
    if (dismissed) {
      setExitPopupDismissed(true)
      return
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !exitPopupDismissed && !showExitPopup) {
        setShowExitPopup(true)
      }
    }

    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [exitPopupDismissed, showExitPopup])

  const handleCloseExitPopup = () => {
    setShowExitPopup(false)
    setExitPopupDismissed(true)
    if (typeof window !== "undefined") {
      sessionStorage.setItem("exit_popup_dismissed", "true")
    }
  }

  const handleAcceptExitOffer = () => {
    handleCloseExitPopup()
    handleBuyNow()
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const openReviewsPopup = (review: Review) => {
    setSelectedReview(review)
    setIsReviewsPopupOpen(true)
  }

  const closeReviewsPopup = () => {
    setIsReviewsPopupOpen(false)
    setSelectedReview(null)
  }

  const toggleVideoPlay = (index: number) => {
    const video = videoRefs.current[index]
    if (video) {
      if (video.paused) {
        video.play()
        setIsVideoPlaying(true)
      } else {
        video.pause()
        setIsVideoPlaying(false)
      }
    }
  }

  const openVideoModal = (index: number) => {
    setSelectedVideoForModal(index)
    setTimeout(() => {
      if (modalVideoRef.current) {
        modalVideoRef.current.play()
      }
    }, 100)
  }

  const closeVideoModal = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause()
    }
    setSelectedVideoForModal(null)
  }

  const openReviewVideoModal = (videoSrc: string) => {
    setSelectedReviewVideo(videoSrc)
    setTimeout(() => {
      if (reviewVideoRef.current) {
        reviewVideoRef.current.play()
      }
    }, 100)
  }

  const closeReviewVideoModal = () => {
    if (reviewVideoRef.current) {
      reviewVideoRef.current.pause()
    }
    setSelectedReviewVideo(null)
  }

  const currentImages =
    product.colorVariants && selectedColor !== null ? product.colorVariants[selectedColor].images : product.images

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % currentImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + currentImages.length) % currentImages.length)
  }

  const nextZoomedImage = () => {
    setZoomedImageIndex((prev) => (prev + 1) % currentImages.length)
  }

  const prevZoomedImage = () => {
    setZoomedImageIndex((prev) => (prev - 1 + currentImages.length) % currentImages.length)
  }

  const openZoomedImage = (index: number) => {
    setZoomedImageIndex(index)
    setZoomedImage(currentImages[index])
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextImage()
    }
    if (touchStart - touchEnd < -75) {
      prevImage()
    }
  }

  const handleBuyNow = () => {
    const selectedColorName =
      product.colorVariants && selectedColor !== null ? product.colorVariants[selectedColor].name : "Padrão"

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: currentImages[0],
      color: selectedColorName,
    })

    router.push("/checkout")
  }

  const filteredReviews = selectedRating ? reviews.filter((review) => review.rating === selectedRating) : reviews

  const displayedReviews = showAllReviews ? filteredReviews : filteredReviews.slice(0, 6)

  const deliveryDates = useMemo(() => {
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

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Added urgency banner at the top */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white py-3 px-4 text-center sticky top-0 z-50 shadow-lg">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <Flame className="w-5 h-5 animate-pulse" />
          <span className="font-bold text-sm sm:text-base">
            OFERTA EXPIRA EM: {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </span>
          <span className="text-xs sm:text-sm">• Últimas 8 unidades disponíveis</span>
        </div>
      </div>

      <div className="fixed bottom-28 left-4 z-40 flex flex-col gap-2">
        <div className="flex items-center gap-1.5 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-2.5 py-1 rounded-full text-[11px] font-medium shadow-md animate-blink-slow">
          <Flame className="w-3 h-3" />
          <span>Em Alta</span>
        </div>
        <div className="flex items-center gap-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-2.5 py-1 rounded-full text-[11px] font-medium shadow-md animate-blink-slow">
          <Eye className="w-3 h-3" />
          <span>{viewingCount} olhando</span>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-hidden">
        <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-rose-50 rounded-2xl p-6 sm:p-8 mb-8 border-2 border-rose-200">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 text-center text-balance bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent leading-tight">
            O Gua Sha que 50 mil mulheres amam
          </h1>
          <p className="text-lg sm:text-xl text-center text-gray-700 font-medium mb-4">
            Pele de vidro em 28 dias • Resultados reais comprovados
          </p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-lg">5.0</span>
            <span className="text-muted-foreground">(1.232 avaliações)</span>
          </div>
          <div className="text-center">
            <span className="text-5xl sm:text-6xl font-black text-rose-600">R$ {product.price.toFixed(2)}</span>
            <span className="ml-3 text-2xl text-muted-foreground line-through">
              R$ {product.originalPrice.toFixed(2)}
            </span>
            <div className="mt-2">
              <span className="inline-block px-4 py-2 bg-rose-600 text-white text-lg font-bold rounded-full">
                {product.discount}% OFF • Frete GRÁTIS
              </span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 mb-12 sm:mb-16">
          <div className="space-y-3 sm:space-y-4 w-full max-w-full overflow-hidden">
            <div
              className="relative w-full bg-white rounded-xl sm:rounded-2xl overflow-hidden group"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="aspect-square flex items-center justify-center w-full">
                <img
                  src={currentImages[currentImageIndex] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-contain p-2 sm:p-4 md:p-6 lg:p-8"
                />
              </div>

              {/* Zoom button */}
              <button
                onClick={() => openZoomedImage(currentImageIndex)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Ampliar imagem"
              >
                <ZoomIn className="w-5 h-5 text-gray-700" />
              </button>

              {/* Navigation arrows */}
              {currentImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Imagem anterior"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Próxima imagem"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
                {currentImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all ${
                      index === currentImageIndex ? "bg-foreground w-4 sm:w-6" : "bg-foreground/30"
                    }`}
                    aria-label={`Ir para imagem ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {currentImages.length > 1 && (
              <div className="-mx-1 px-1 overflow-x-auto">
                <div className="flex gap-2 pb-2">
                  {currentImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-colors bg-white ${
                        index === currentImageIndex ? "border-foreground" : "border-transparent"
                      }`}
                    >
                      <div className="w-full h-full flex items-center justify-center p-1 sm:p-1.5">
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`${product.name} ${index + 1}`}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Removed video carousel section from here */}
          </div>

          <div className="space-y-4 sm:space-y-6 w-full max-w-full overflow-hidden">
            <div>
              <h1 className="text-2xl leading-tight sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-balance">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-4 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-base">{product.rating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">(1.232 avaliações)</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-5 flex-wrap">
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Package className="w-4 h-4 text-rose-500" />
                  <span className="font-semibold text-foreground">{product.sold.toLocaleString()}</span>
                  <span>vendidos</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-rose-50 border border-rose-200 rounded-full">
                  <BadgeCheck className="w-3.5 h-3.5 text-rose-600" />
                  <span className="text-xs font-medium text-rose-700">Original</span>
                </div>
              </div>

              <div className="flex items-baseline gap-3 mb-5 flex-wrap">
                <span className="text-4xl leading-none sm:text-5xl font-bold text-rose-600">
                  R$ {product.price.toFixed(2)}
                </span>
                <span className="text-lg sm:text-xl text-muted-foreground line-through">
                  R$ {product.originalPrice.toFixed(2)}
                </span>
                <span className="px-2 py-1 bg-rose-600 text-white text-sm font-bold rounded-md">
                  {product.discount}% OFF
                </span>
              </div>

              <div className="bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200 rounded-xl p-4 mb-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Truck className="w-5 h-5 text-rose-600" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Frete grátis</p>
                      <p className="text-xs text-gray-600">Chega em 4 dias</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">{deliveryDates.date}</p>
                    <p className="text-xs text-gray-600">{deliveryDates.dayName}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="bg-white border border-rose-100 rounded-xl p-3 flex flex-col items-center justify-center text-center hover:border-rose-300 transition-colors">
                  <Shield className="w-5 h-5 text-rose-600 mb-2" />
                  <span className="text-xs font-medium leading-tight">Compra Segura</span>
                </div>
                <div className="bg-white border border-rose-100 rounded-xl p-3 flex flex-col items-center justify-center text-center hover:border-rose-300 transition-colors">
                  <RotateCcw className="w-5 h-5 text-rose-600 mb-2" />
                  <span className="text-xs font-medium leading-tight">7 dias devolução</span>
                </div>
                <div className="bg-white border border-rose-100 rounded-xl p-3 flex flex-col items-center justify-center text-center hover:border-rose-300 transition-colors">
                  <BadgeCheck className="w-5 h-5 text-rose-600 mb-2" />
                  <span className="text-xs font-medium leading-tight">Garantia 30 dias</span>
                </div>
              </div>

              {product.lowStock && (
                <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-3.5 mb-5">
                  <div className="flex items-center gap-2.5">
                    <Package className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <div>
                      <p className="text-red-700 font-bold text-sm">Últimas unidades!</p>
                      <p className="text-xs text-red-600">Restam apenas 8 em estoque</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {product.colorVariants && (
              <div className="w-full max-w-full overflow-hidden">
                <h3 className="font-semibold mb-2 text-sm">
                  Cor: {selectedColor !== null ? product.colorVariants[selectedColor].name : "Selecione uma opção"}
                </h3>
                <div className="-mx-1 px-1 overflow-x-auto">
                  <div className="flex gap-2 pb-2">
                    {product.colorVariants.map((variant, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSelectedColor(index)
                          setCurrentImageIndex(0)
                        }}
                        className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-colors bg-white ${
                          index === selectedColor ? "border-foreground" : "border-border"
                        }`}
                      >
                        <div className="w-full h-full flex items-center justify-center p-1.5 sm:p-2">
                          <img
                            src={variant.image || "/placeholder.svg"}
                            alt={variant.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div>
              <h3 className="font-semibold mb-2 text-sm">Quantidade</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 sm:w-10 sm:h-10 rounded-lg border border-border flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="Diminuir quantidade"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-bold text-base">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 sm:w-10 sm:h-10 rounded-lg border border-border flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label="Aumentar quantidade"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 flex items-center gap-3">
            <Play className="w-7 h-7 sm:w-8 sm:h-8 text-rose-600" />
            Veja como usar (Vídeos reais)
          </h2>
          <div className="-mx-1 px-1 overflow-x-auto">
            <div className="flex gap-4 pb-2">
              {productVideos.map((videoSrc, index) => (
                <button
                  key={index}
                  onClick={() => openVideoModal(index)}
                  className="relative flex-shrink-0 w-40 h-56 sm:w-48 sm:h-64 rounded-2xl overflow-hidden bg-black group shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el
                    }}
                    src={videoSrc}
                    poster={
                      index === 0
                        ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OJO1RGW1HCP7quRi3kTWfNmiBFC0v2.png"
                        : index === 1
                          ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WXtGUe59yxq8ltDZtg6Pd90EwLbn41.png"
                          : "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-IcAzyommz7QGx4Fw24cEUKKDc67MDd.png"
                    }
                    className="w-full h-full object-cover"
                    preload="metadata"
                    muted
                    playsInline
                    loop
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/95 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-rose-600 ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2.5 py-1 rounded-lg font-medium">
                    0:{15 + index * 5}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center px-4">
            <Button
              onClick={handleBuyNow}
              size="lg"
              className="h-12 sm:h-14 px-8 sm:px-12 text-sm sm:text-base md:text-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105 w-full sm:w-auto max-w-full sm:max-w-md leading-relaxed py-3"
            >
              Quero o meu agora →
            </Button>
            <p className="text-xs sm:text-sm text-muted-foreground mt-4 px-2">
              ✓ Frete grátis • ✓ Entrega em 4 dias • ✓ Garantia 30 dias
            </p>
          </div>
        </div>

        <div className="mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 flex items-center gap-3">
            <Award className="w-7 h-7 sm:w-8 sm:h-8 text-rose-600" />
            Transformações Reais em 28 dias
          </h2>
          <p className="text-lg text-muted-foreground mb-8">Fotos enviadas por clientes que usaram diariamente</p>
          <div className="-mx-1 px-1 overflow-x-auto">
            <div className="flex gap-4 pb-2">
              {resultImages.map((imageSrc, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedResultImage(imageSrc)}
                  className="relative flex-shrink-0 w-52 h-72 sm:w-60 sm:h-80 rounded-2xl overflow-hidden bg-white shadow-lg border-2 border-rose-200 cursor-pointer hover:scale-105 hover:shadow-xl transition-all"
                >
                  <img
                    src={imageSrc || "/placeholder.svg"}
                    alt={`Resultado ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white text-sm font-bold">Antes e Depois</p>
                    <p className="text-white/90 text-xs">28 dias de uso</p>
                  </div>
                  <div className="absolute top-3 right-3 bg-rose-600 text-white text-xs px-2.5 py-1 rounded-full font-bold">
                    Resultado Real
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center px-4">
            <Button
              onClick={handleBuyNow}
              size="lg"
              className="h-12 sm:h-14 px-8 sm:px-12 text-sm sm:text-base md:text-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105 w-full sm:w-auto max-w-full sm:max-w-md leading-relaxed py-3"
            >
              Eu quero ter esses resultados →
            </Button>
          </div>
        </div>

        <div className="mb-12 sm:mb-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 h-12">
              <TabsTrigger value="description" className="text-base font-medium">
                O que é
              </TabsTrigger>
              <TabsTrigger value="instructions" className="text-base font-medium">
                Como usar
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="space-y-6">
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 border border-rose-200">
                <h3 className="font-bold text-xl mb-4">Por que você precisa deste Gua Sha?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
                    <span className="text-base">
                      <strong>Reduz inchaço facial</strong> - Drena líquidos acumulados
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
                    <span className="text-base">
                      <strong>Define o contorno</strong> - Realça maçãs do rosto e maxilar
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
                    <span className="text-base">
                      <strong>Clareia olheiras</strong> - Melhora circulação na área dos olhos
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
                    <span className="text-base">
                      <strong>Relaxa tensão facial</strong> - Alivia dores de cabeça e bruxismo
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
                    <span className="text-base">
                      <strong>Pele mais firme</strong> - Estimula produção de colágeno
                    </span>
                  </li>
                </ul>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">{product.description}</p>
            </TabsContent>

            <TabsContent value="instructions" className="space-y-6">
              <h3 className="font-semibold text-lg mb-6">Instruções de Uso:</h3>
              <ul className="space-y-4">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-2 flex-shrink-0" />
                    <span className="text-base text-muted-foreground leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">O que elas estão dizendo</h2>
              <p className="text-lg text-muted-foreground">1.232 mulheres aprovaram</p>
            </div>
          </div>

          <div className="space-y-6">
            {displayedReviews.map((review) => (
              <div
                key={review.id}
                className="border-2 border-rose-100 rounded-xl p-5 bg-white hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">
                  <div className="mb-2">
                    <span className="font-semibold text-base">{review.userName}</span>
                  </div>

                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground">
                    {review.verified && (
                      <span className="flex items-center gap-1 text-xs text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full font-medium">
                        <ThumbsUp className="w-3 h-3" />
                        Compra verificada
                      </span>
                    )}
                    {review.purchaseDate && <span className="whitespace-nowrap">Compra: 04 de nov</span>}
                    {review.deliveryDate && review.purchaseDate && <span>•</span>}
                    {review.deliveryDate && <span className="whitespace-nowrap">Entrega: 07 de nov</span>}
                  </div>
                </div>

                <p className="text-base text-muted-foreground mb-4 leading-relaxed">{review.comment}</p>

                {review.sellerReply && (
                  <div className="mt-4 mb-4 pl-4 border-l-2 border-rose-300 bg-rose-50/50 py-4 pr-4 rounded-r-lg">
                    <div className="flex items-start gap-2.5">
                      <Store className="w-4 h-4 text-rose-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="font-semibold text-sm text-rose-700">Resposta do vendedor:</span>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{review.sellerReply}</p>
                      </div>
                    </div>
                  </div>
                )}

                {review.images && review.images.length > 0 && (
                  <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
                    {review.images.map((image, index) => {
                      const isVideo = image.endsWith(".mp4") || image.endsWith(".webm")

                      if (isVideo) {
                        return (
                          <button
                            key={index}
                            onClick={() => openReviewVideoModal(image)}
                            className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden hover:opacity-80 transition-opacity bg-black"
                          >
                            <video
                              src={image}
                              className="w-full h-full object-cover"
                              preload="metadata"
                              muted
                              playsInline
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <div className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center">
                                <Play className="w-3 h-3 text-rose-600 ml-0.5" />
                              </div>
                            </div>
                          </button>
                        )
                      }

                      return (
                        <button
                          key={index}
                          onClick={() => setSelectedReviewImage(image)}
                          className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden hover:opacity-80 transition-opacity"
                        >
                          <img
                            src={image || "/placeholder.svg"}
                            alt={`Review ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      )
                    })}
                  </div>
                )}

                {review.resultPhotos && (
                  <button
                    onClick={() => openReviewsPopup(review)}
                    className="flex items-center gap-1.5 text-xs text-teal-600 hover:text-teal-700 font-medium"
                  >
                    <Award className="w-3.5 h-3.5" />
                    Ver fotos de resultado
                  </button>
                )}
              </div>
            ))}
          </div>

          {filteredReviews.length > 6 && (
            <div className="text-center mt-6">
              <Button variant="outline" onClick={() => setShowAllReviews(!showAllReviews)} className="min-w-[200px]">
                {showAllReviews ? "Ver menos" : "Ver mais avaliações"}
              </Button>
            </div>
          )}

          <div className="mt-10 text-center bg-gradient-to-r from-rose-600 to-pink-600 rounded-2xl p-4 sm:p-6 md:p-8 mx-4 sm:mx-0">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3 text-balance px-2">
              Junte-se a 50 mil mulheres satisfeitas
            </h3>
            <p className="text-white/90 mb-4 sm:mb-6 text-sm sm:text-base md:text-lg px-2">
              Últimas 8 unidades com frete grátis
            </p>
            <Button
              onClick={handleBuyNow}
              size="lg"
              className="h-14 sm:h-16 md:h-18 px-8 sm:px-12 md:px-16 text-sm sm:text-base md:text-lg lg:text-xl font-bold bg-white text-rose-600 hover:bg-gray-100 shadow-2xl hover:scale-105 transition-all w-full sm:w-auto max-w-full leading-relaxed py-4"
            >
              Comprar Agora com Desconto →
            </Button>
            <p className="text-white/80 text-xs sm:text-sm mt-4 sm:mt-5 px-2">
              ✓ Garantia de 30 dias • ✓ Troca grátis • ✓ Entrega rastreada
            </p>
          </div>
        </div>

        <div className="mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 flex items-center gap-3">
            <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-rose-600" />
            Perguntas ao Vendedor
          </h2>
          <div className="space-y-4">
            {[
              {
                question: "O produto é realmente de aço inoxidável?",
                answer: "Sim! Nosso Gua Sha é feito de aço inoxidável 100% puro e hipoalergênico.",
                date: "Há 1 dia",
              },
              {
                question: "Quanto tempo para ver resultados?",
                answer:
                  "A maioria dos clientes relata redução de inchaço nos primeiros usos. Para definição facial, recomendamos uso diário por 3-4 semanas.",
                date: "Há 2 dias",
              },
              {
                question: "Pode usar com produtos de skincare?",
                answer:
                  "Sim! Recomendamos usar com sérum ou óleo facial. O Gua Sha ajuda na absorção e potencializa os resultados.",
                date: "Há 3 dias",
              },
            ].map((qa, index) => (
              <div
                key={index}
                className="border border-border rounded-xl p-5 bg-white hover:bg-rose-50/30 hover:border-rose-200 transition-all"
              >
                <div className="flex items-start gap-2.5 mb-4">
                  <MessageCircle className="w-4 h-4 text-muted-foreground mt-1 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-base mb-1">{qa.question}</p>
                    <p className="text-xs text-muted-foreground">{qa.date}</p>
                  </div>
                </div>
                <div className="pl-6">
                  <div className="flex items-start gap-2.5">
                    <Store className="w-4 h-4 text-rose-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-sm text-rose-700">Parapele</span>
                      <p className="text-base text-muted-foreground mt-2 leading-relaxed">{qa.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Accordion type="single" collapsible>
              <AccordionItem value="more-questions" className="border-0">
                <AccordionTrigger className="hover:no-underline py-3 text-sm font-medium text-teal-600 hover:text-teal-700">
                  Ver mais perguntas (3)
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-3">
                  {[
                    {
                      question: "Como fazer a limpeza do produto?",
                      answer:
                        "Lave com água e sabão neutro após cada uso. Por ser de aço inoxidável, pode higienizar com álcool 70%.",
                      date: "Há 5 dias",
                    },
                    {
                      question: "Qual a diferença entre o Gua Sha de aço e o de pedra?",
                      answer:
                        "O de aço inoxidável é mais higiênico, durável e oferece efeito refrescante natural. Não mancha e é mais fácil de limpar.",
                      date: "Há 1 semana",
                    },
                    {
                      question: "Vem com manual de instruções?",
                      answer:
                        "Sim! Cada produto vem com guia completo mostrando técnicas de massagem e dicas para melhores resultados.",
                      date: "Há 1 semana",
                    },
                  ].map((qa, index) => (
                    <div key={index} className="border border-border rounded-lg p-3 bg-white">
                      <div className="flex items-start gap-2 mb-2">
                        <MessageCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm mb-0.5">{qa.question}</p>
                          <p className="text-xs text-muted-foreground">{qa.date}</p>
                        </div>
                      </div>
                      <div className="pl-6">
                        <div className="flex items-start gap-2">
                          <Store className="w-3.5 h-3.5 text-teal-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="font-semibold text-xs text-teal-700">Parapele</span>
                            <p className="text-sm text-muted-foreground mt-1">{qa.answer}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        <div className="mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Perguntas Frequentes</h2>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="border rounded-xl px-4 bg-white">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left text-base">Como funciona a entrega?</span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pb-4 leading-relaxed">
                Enviamos seus pedidos em até 24h após a confirmação do pagamento. O prazo de entrega é de 4 a 8 dias
                úteis para todo o Brasil. Você receberá o código de rastreamento por e-mail para acompanhar seu pedido.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border rounded-xl px-4 bg-white">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left text-base">Posso trocar ou devolver?</span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pb-4 leading-relaxed">
                Sim! Você tem 7 dias corridos a partir do recebimento para solicitar troca ou devolução. O produto deve
                estar em perfeito estado, com embalagem original e sem sinais de uso. Entre em contato conosco e faremos
                todo o processo de forma simples.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border rounded-xl px-4 bg-white">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left text-base">O produto é original?</span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pb-4 leading-relaxed">
                Sim, trabalhamos apenas com produtos 100% originais e de alta qualidade. Todos os nossos itens passam
                por rigoroso controle de qualidade antes do envio. Garantimos a autenticidade de todos os produtos
                vendidos em nossa loja.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border rounded-xl px-4 bg-white">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left text-base">Qual a garantia do produto?</span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pb-4 leading-relaxed">
                Todos os nossos produtos possuem garantia de 30 dias contra defeitos de fabricação. Caso identifique
                algum problema, entre em contato conosco e providenciaremos a troca ou reembolso integral.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border rounded-xl px-4 bg-white">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left text-base">Como usar o produto corretamente?</span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pb-4 leading-relaxed">
                Cada produto vem com manual de instruções detalhado. Recomendamos uso diário para melhores resultados.
                Em caso de dúvidas, nossa equipe está disponível para orientações sobre a melhor forma de usar.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="border rounded-xl px-4 bg-white">
              <AccordionTrigger className="hover:no-underline py-4">
                <span className="font-semibold text-left text-base">Vocês emitem nota fiscal?</span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pb-4 leading-relaxed">
                Sim, emitimos nota fiscal eletrônica para todas as compras. A nota será enviada para o seu e-mail junto
                com a confirmação do pedido.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="mb-16 sm:mb-20 bg-gradient-to-br from-rose-50 via-pink-50 to-rose-50 rounded-2xl p-8 border-2 border-rose-200">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0 border-2 border-rose-300">
              <Store className="w-7 h-7 text-rose-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold mb-1">Parapele Shop</h3>
              <p className="text-sm text-muted-foreground mb-3">Vendedor verificado</p>
              <div className="flex items-center gap-1.5 mb-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-base font-semibold ml-1">5.0</span>
                <span className="text-sm text-muted-foreground ml-1">(2.847)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white rounded-xl p-4 border border-rose-200">
              <div className="flex items-center gap-2 mb-1">
                <MessageCircle className="w-4 h-4 text-rose-600" />
                <span className="font-semibold text-sm">Tempo de resposta</span>
              </div>
              <p className="text-2xl font-bold text-rose-600 mb-0.5">2h</p>
              <p className="text-xs text-muted-foreground">Responde em até 2 horas</p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-rose-200">
              <div className="flex items-center gap-2 mb-1">
                <Truck className="w-4 h-4 text-rose-600" />
                <span className="font-semibold text-sm">Taxa de entrega</span>
              </div>
              <p className="text-2xl font-bold text-rose-600 mb-0.5">98%</p>
              <p className="text-xs text-muted-foreground">Entregas no prazo</p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-rose-200">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="w-4 h-4 text-rose-600" />
                <span className="font-semibold text-sm">Ativo desde</span>
              </div>
              <p className="text-2xl font-bold text-rose-600 mb-0.5">2020</p>
              <p className="text-xs text-muted-foreground">5 anos de experiência</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-rose-200">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Loja especializada em produtos de beleza e cuidados com a pele. Trabalhamos com as melhores marcas e
              garantimos produtos originais com entrega rápida e segura.
            </p>
          </div>
        </div>

        <div className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-2">
            <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600" />
            Compra e Entrega
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 rounded-lg p-4">
              <p className="font-semibold text-sm mb-3">Novembro (Este mês)</p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Compras</span>
                  <span className="font-bold text-lg text-rose-600">1.847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Entregas com sucesso</span>
                  <span className="font-bold text-lg text-rose-600">98.7%</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="font-semibold text-sm mb-3">Outubro (Mês anterior)</p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Compras</span>
                  <span className="font-bold text-lg text-gray-700">1.632</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Entregas com sucesso</span>
                  <span className="font-bold text-lg text-gray-700">98.9%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showExitPopup && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl animate-in zoom-in slide-in-from-bottom-4 duration-300">
            <div className="p-6 sm:p-8 text-center">
              <button
                onClick={handleCloseExitPopup}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 transition-colors"
                aria-label="Fechar"
              >
                ✕
              </button>

              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <span className="text-4xl">🎁</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black mb-3 text-balance">Espere!</h3>
                <p className="text-lg font-bold text-rose-600 mb-2">Desconto EXTRA de 10% só pra você</p>
                <p className="text-sm text-gray-600">Última chance para economizar ainda mais!</p>
              </div>

              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-5 mb-6 border-2 border-rose-200">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-3xl font-black text-gray-400 line-through">R$ {product.price.toFixed(2)}</span>
                  <span className="text-4xl font-black text-rose-600">R$ {(product.price * 0.9).toFixed(2)}</span>
                </div>
                <p className="text-sm font-bold text-rose-700">
                  Economize R$ {(product.price * 0.1).toFixed(2)} agora!
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleAcceptExitOffer}
                  size="lg"
                  className="w-full h-14 text-lg font-bold bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 shadow-xl"
                >
                  Quero o Desconto Extra! →
                </Button>
                <button
                  onClick={handleCloseExitPopup}
                  className="w-full text-sm text-gray-500 hover:text-gray-700 font-medium"
                >
                  Não, obrigada
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-4">Oferta válida apenas para esta visita</p>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-2xl z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-3 sm:gap-4 max-w-xl mx-auto">
            <div className="flex flex-col items-start min-w-0 flex-shrink">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1 leading-tight">Total</p>
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-red-500 leading-tight truncate">
                R$ {(product.price * quantity).toFixed(2)}
              </p>
            </div>
            <Button
              onClick={handleBuyNow}
              size="lg"
              className="h-11 sm:h-13 md:h-15 px-6 sm:px-10 md:px-16 text-sm sm:text-base md:text-lg font-bold shadow-lg hover:shadow-xl transition-all flex-shrink-0 py-2.5"
            >
              Comprar
            </Button>
          </div>
        </div>
      </div>

      {zoomedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setZoomedImage(null)}
        >
          <button
            onClick={() => setZoomedImage(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white text-xl font-bold z-10"
          >
            ✕
          </button>

          {currentImages.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  prevZoomedImage()
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white z-10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  nextZoomedImage()
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white z-10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </>
          )}

          <div className="relative w-full max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={currentImages[zoomedImageIndex] || "/placeholder.svg"}
              alt={`${product.name} ampliado`}
              className="w-full h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              {zoomedImageIndex + 1} / {currentImages.length}
            </div>
          </div>
        </div>
      )}

      {selectedVideoForModal !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeVideoModal}>
          <button
            onClick={closeVideoModal}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
          >
            ✕
          </button>
          <div
            className="w-full max-w-md aspect-[9/16] bg-black rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              ref={modalVideoRef}
              src={productVideos[selectedVideoForModal]}
              poster={
                selectedVideoForModal === 0
                  ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OJO1RGW1HCP7quRi3kTWfNmiBFC0v2.png"
                  : selectedVideoForModal === 1
                    ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WXtGUe59yxq8ltDZtg6Pd90EwLbn41.png"
                    : "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-IcAzyommz7QGx4Fw24cEUKKDc67MDd.png"
              }
              className="w-full h-full object-contain"
              controls
              autoPlay
              playsInline
              loop
            />
          </div>
        </div>
      )}

      {selectedResultImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedResultImage(null)}
        >
          <button
            onClick={() => setSelectedResultImage(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white text-xl font-bold z-10"
          >
            ✕
          </button>
          <div className="relative w-full max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedResultImage || "/placeholder.svg"}
              alt="Resultado ampliado"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {selectedReviewImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedReviewImage(null)}
        >
          <button
            onClick={() => setSelectedReviewImage(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white text-xl font-bold z-10"
          >
            ✕
          </button>
          <div className="relative w-full max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedReviewImage || "/placeholder.svg"}
              alt="Review ampliada"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      {selectedReviewVideo && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeReviewVideoModal}
        >
          <button
            onClick={closeReviewVideoModal}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
          >
            ✕
          </button>
          <div
            className="w-full max-w-md aspect-[9/16] bg-black rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              ref={reviewVideoRef}
              src={selectedReviewVideo}
              className="w-full h-full object-contain"
              controls
              autoPlay
              playsInline
              loop
            />
          </div>
        </div>
      )}

      <ReviewsPopup
        isOpen={isReviewsPopupOpen}
        onClose={closeReviewsPopup}
        review={selectedReview}
        productName={product.name}
      />
      <ResultsPopup productId={product.id} />
    </div>
  )
}
