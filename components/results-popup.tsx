"use client"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface ResultBlock {
  id: number
  image: string
  title: string
  description: string
}

const resultBlocks: ResultBlock[] = [
  {
    id: 1,
    image: "/result-jawline-1.png",
    title: "Definição de Mandíbula em 30 dias",
    description: "Resultados visíveis com o uso contínuo do guasha facial. Contorno facial mais definido e harmônico.",
  },
  {
    id: 2,
    image: "/result-jawline-2.png",
    title: "Redução de Inchaço e Contorno Facial",
    description: "Efeito lifting natural após uso regular da técnica de massagem facial com guasha.",
  },
  {
    id: 3,
    image: "/result-jawline-3.png",
    title: "Linha da Mandíbula Mais Marcada",
    description: "Drenagem linfática eficaz com o guasha. Rosto mais esculpido e definido naturalmente.",
  },
  {
    id: 4,
    image: "/result-jawline-4.png",
    title: "Harmonização Facial Natural",
    description: "Simetria facial melhorada em 45 dias. Redução de assimetrias e contorno mais equilibrado.",
  },
  {
    id: 5,
    image: "/result-jawline-5.png",
    title: "Firmeza e Elasticidade Recuperada",
    description: "Pele mais firme e elástica com o uso contínuo da massagem facial com guasha.",
  },
  {
    id: 6,
    image: "/result-jawline-6.png",
    title: "Redução de Papada e Duplo Queixo",
    description: "Contorno do pescoço mais definido após 60 dias de uso regular do guasha.",
  },
  {
    id: 7,
    image: "/result-jawline-7.png",
    title: "Efeito Lifting Natural",
    description: "Redução de flacidez facial com técnica de massagem ascendente. Rosto mais jovem e levantado.",
  },
  {
    id: 8,
    image: "/result-transform-8.png",
    title: "Transformação Completa em 90 dias",
    description: "Mudança significativa na estrutura facial. Mandíbula mais projetada e definida com uso consistente.",
  },
  {
    id: 9,
    image: "/result-transform-9.png",
    title: "Definição Facial Aprimorada",
    description: "Redução de inchaço facial e melhora na definição da linha da mandíbula em 60 dias.",
  },
  {
    id: 10,
    image: "/result-transform-10.png",
    title: "Projeção de Mandíbula Melhorada",
    description: "Resultado impressionante com técnica avançada de massagem. Perfil facial mais masculino e definido.",
  },
  {
    id: 11,
    image: "/result-transform-11.png",
    title: "Contorno Facial Esculpido",
    description: "Transformação natural do contorno facial. Redução de gordura localizada e definição muscular.",
  },
  {
    id: 12,
    image: "/result-transform-12.png",
    title: "Ângulo Mandibular Aprimorado",
    description: "Melhora dramática na definição da mandíbula. Resultado de 120 dias de uso dedicado do guasha.",
  },
]

interface ResultsPopupProps {
  productId?: string
  isOpen?: boolean
  onClose?: () => void
}

export function ResultsPopup({ productId, isOpen = false, onClose }: ResultsPopupProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? resultBlocks.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === resultBlocks.length - 1 ? 0 : prev + 1))
  }

  if (!isOpen) return null

  const currentResult = resultBlocks[currentIndex]

  const handleClose = () => {
    if (onClose) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
      onClick={handleClose}
      role="presentation"
    >
      <div
        className="relative w-full max-w-3xl max-h-[95vh] bg-background rounded-2xl shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="results-title"
      >
        <div className="flex-shrink-0 flex items-center justify-between p-4 md:p-6 border-b border-border/50">
          <div>
            <h2 id="results-title" className="text-xl md:text-2xl font-bold text-foreground">
              Transformações Reais
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              {currentIndex + 1} de {resultBlocks.length}
            </p>
          </div>
          <Button
            onClick={handleClose}
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-muted hover:rotate-90 transition-all duration-300"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col items-center justify-center p-4 md:p-6">
          <div className="w-full max-w-2xl space-y-4">
            <div className="relative w-full rounded-xl overflow-hidden bg-muted shadow-lg">
              <img
                src={currentResult.image || "/placeholder.svg"}
                alt={currentResult.title}
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <Button
                onClick={handlePrevious}
                variant="outline"
                size="icon"
                className="rounded-full h-10 w-10 md:h-12 md:w-12 bg-transparent"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <div className="flex-1 text-center space-y-1">
                <h3 className="text-sm md:text-base font-bold text-foreground">{currentResult.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{currentResult.description}</p>
              </div>

              <Button
                onClick={handleNext}
                variant="outline"
                size="icon"
                className="rounded-full h-10 w-10 md:h-12 md:w-12 bg-transparent"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2">
              {resultBlocks.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                  }`}
                  aria-label={`Ver resultado ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 p-4 md:p-6 border-t border-border/50 bg-muted/20">
          <div className="flex items-center justify-around gap-4 text-sm">
            <div className="text-center">
              <p className="text-xl md:text-2xl font-bold text-foreground">{resultBlocks.length}</p>
              <p className="text-muted-foreground text-xs font-medium">Transformações</p>
            </div>
            <div className="w-px h-10 bg-border/40" />
            <div className="text-center">
              <p className="text-xl md:text-2xl font-bold text-foreground">4.9★</p>
              <p className="text-muted-foreground text-xs font-medium">Avaliação</p>
            </div>
            <div className="w-px h-10 bg-border/40" />
            <div className="text-center">
              <p className="text-xl md:text-2xl font-bold text-foreground">100%</p>
              <p className="text-muted-foreground text-xs font-medium">Satisfação</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultsPopup
