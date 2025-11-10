"use client"
import { ProductPageClient } from "@/components/product-page-client"
import { Header } from "@/components/header"

const product = {
  id: "2",
  name: "Placa de Aço Inoxidável Gua Sha para Levantamento Facial, Beleza, Dobras Nasolabiais, Massagem Ocular",
  price: 12.71,
  originalPrice: 17.9,
  image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-IZ2C2ys6tDmPcZDFVIoVIPTijnaXL6.png",
  images: [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-IZ2C2ys6tDmPcZDFVIoVIPTijnaXL6.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wA59LKm20sPDtGx7mpoPmhAWp8Q6wG.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-W68gQmFKsJCKSSFxY5hoGoWo1STpJs.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-w3IcnXBptQ4JHHfb6dhPI9cD194I18.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-s32DS7oU1ygpybPgrNE5t5zTTVwPUz.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-yxupuj9W67RcSXfCf3VZt6wdnVxQz6.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1MTdQ33zwdokSq1k0Kj9ky3AJQ990Q.png",
  ],
  rating: 4.7,
  sold: 4281,
  discount: 29,
  freeShipping: true,
  lowStock: true,
  description:
    "Kit completo de aço inoxidável premium com guasha e rolo facial. Ideal para massagem facial, contorno, lifting natural e redução de inchaço.",
  features: [
    "Aço inoxidável cirúrgico",
    "Kit 2 em 1: Guasha + Rolo",
    "Efeito refrescante natural",
    "Durável e higiênico",
    "Design ergonômico",
    "Fácil limpeza",
    "Não oxida",
    "Bolsa de armazenamento inclusa",
  ],
  colorVariants: [
    {
      name: "Forma de amor - fina (com bolso)",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-L4CcxfRIj2lh5MpbkI2dTowbVNqSIj.png",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-L4CcxfRIj2lh5MpbkI2dTowbVNqSIj.png"],
    },
    {
      name: "Forma de amor - Grosso (com bolso)",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-h0kNTSuLpz9DyO9K5ua9zdQl520bjY.png",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-h0kNTSuLpz9DyO9K5ua9zdQl520bjY.png"],
    },
  ],
}

const reviews = [
  {
    id: "1",
    userName: "Juliana M.",
    rating: 5,
    date: "Há 2 dias",
    purchaseDate: "24 de jan",
    deliveryDate: "1 de fev",
    comment:
      "Melhor compra que fiz! O kit é lindo e funciona muito bem. Meu rosto desincha de verdade. Super recomendo!",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gua-sha-9.png-Pz3GQ8tL39enTv64qsfGMQWqr8lyZ5.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gua-sha-8-K8ICvYQLGt9R05nVbAQamkYm5a4qc7.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/package-1-5BcGF11un2HGqr87RAe17VVJxMWXVt.png",
    ],
    verified: true,
    resultPhotos: {
      before: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-KFYnPFtIDdzkgZEzY6tMSMDz41EKJg.png",
      after: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-KFYnPFtIDdzkgZEzY6tMSMDz41EKJg.png",
      label: "Após 3 semanas de uso diário",
    },
    sellerReply:
      "Muito obrigada pelo feedback! Ficamos felizes que está gostando do produto. Continue usando diariamente para melhores resultados! 💖",
  },
  {
    id: "2",
    userName: "Fernanda L.",
    rating: 5,
    date: "Há 3 dias",
    purchaseDate: "23 de jan",
    deliveryDate: "31 de jan",
    comment: "Produto incrível! Chegou super rápido. Material de qualidade, não oxida. Uso todos os dias de manhã.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gua-sha-6-mXxwsAsQ2nD5v4Z2JF7ENptmljoiAo.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gua-sha-2-aUNUEugMxRt4soiZBggoLPVo9RDoaV.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gua-sha-7-4yiLBRjRujvYUrgb8V0MppWvjr22wk.png",
    ],
    verified: true,
  },
  {
    id: "3",
    userName: "Camila R.",
    rating: 5,
    date: "Há 5 dias",
    purchaseDate: "20 de jan",
    deliveryDate: "28 de jan",
    comment: "Maravilhoso! Sinto minha pele mais firme e as olheiras melhoraram. Vale muito a pena!",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/br-11134103-7r98o-mbto1zmdmxcp97-0uLG0dydG0dgc8cPFQNjYpFiaqfYG8.webp",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/br-11110103-6kfkq-mbto2j0r7ijre9.16000051751725899-1KN6YzW4KaaUfz2bANuCE6sFPZpGsd.mp4",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/br-11134103-7r98o-mbto1zmdlis903-r1DZvPAtwWQOH8LkrWQdjegamVGprQ.webp",
    ],
    verified: true,
    sellerReply: "Que ótimo saber que está tendo resultados! O uso consistente faz toda diferença mesmo. 😊",
  },
  {
    id: "4",
    userName: "Amanda S.",
    rating: 5,
    date: "Há 1 semana",
    purchaseDate: "18 de jan",
    deliveryDate: "26 de jan",
    comment: "Adorei o kit! Veio com uma bolsinha linda para guardar. Material excelente e muito fácil de usar.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/br-11134103-81z1k-me7ulewo385e1a-oUwYa8pUvJ8B5KdBI9pU2rDhs3xRYp.webp",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/br-11110103-6v5do-me7umq6kepdu11.16000051756942895-BbOF5LswMJWwcKonZuJSB651AJhBb5.mp4",
    ],
    verified: true,
  },
  {
    id: "5",
    userName: "Beatriz P.",
    rating: 5,
    date: "Há 1 semana",
    purchaseDate: "17 de jan",
    deliveryDate: "25 de jan",
    comment: "Produto perfeito! A bolsinha é muito prática e o guasha é lindo. Sensação refrescante incrível na pele.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-IRZcDmdi6YjqZq6yPRricaR7EpWJvF.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gnL3tZu84X88uS7OlWphKWHIN0MYwb.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Z6L08d9C1zgiRJrGEEvxqOdoNtSp2h.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SIEsNWUPr4lIhQeDheeaV47VQQE3H4.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-r5EwYmldX4Wkb7UYrbVnB2mY6UoBn6.png",
    ],
    verified: true,
    sellerReply: "Obrigada pela avaliação! O aço inoxidável realmente oferece essa sensação refrescante natural. ✨",
  },
  {
    id: "6",
    userName: "Patricia G.",
    rating: 5,
    date: "Há 1 semana",
    purchaseDate: "16 de jan",
    deliveryDate: "24 de jan",
    comment:
      "Embalagem impecável! Veio super bem protegido. O case rosa é lindo e de ótima qualidade. O produto é exatamente como na foto.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/br-11110103-6kfkp-lz5599lnppcl92.16000051724090554-FvoWLycpPMZHaQ3MLc1bbtOdLHJW5l.mp4",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-S6ZwN8gUngL5Ax64R10VN4V9QhdpuZ.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JzUe0lkb6IKNp7rILEWAmEU0rsFFBd.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-clkYD9YV8VkLzYW06IWY2O7DgG0fhw.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WT5CUgEuroOtzOQm7itHqy0pXIn3xb.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pWwPG5XujoClmvF5OMnqv5cTjrcw7s.png",
    ],
    verified: true,
  },
  {
    id: "7",
    userName: "Carla T.",
    rating: 5,
    date: "Há 1 semana",
    purchaseDate: "15 de jan",
    deliveryDate: "23 de jan",
    comment:
      "Simplesmente perfeito! Uso antes de dormir e acordo com o rosto bem menos inchado. A qualidade é excelente!",
    images: [],
    verified: true,
  },
  {
    id: "8",
    userName: "Mariana D.",
    rating: 4,
    date: "Há 2 semanas",
    purchaseDate: "10 de jan",
    deliveryDate: "18 de jan",
    comment:
      "Produto muito bom! Só achei que poderia vir com um tutorial mais detalhado, mas no geral estou satisfeita.",
    images: [],
    verified: true,
    sellerReply: "Obrigada pelo feedback! Temos tutoriais completos no nosso Instagram @parapele. Confira lá! 😊",
  },
  {
    id: "9",
    userName: "Renata F.",
    rating: 5,
    date: "Há 2 semanas",
    purchaseDate: "9 de jan",
    deliveryDate: "17 de jan",
    comment:
      "Estou amando! A sensação é muito relaxante e minha pele está visivelmente melhor. Já comprei outro para presentear minha mãe.",
    images: [],
    verified: true,
  },
  {
    id: "10",
    userName: "Tatiana B.",
    rating: 5,
    date: "Há 2 semanas",
    purchaseDate: "8 de jan",
    deliveryDate: "16 de jan",
    comment: "Chegou rapidinho! O produto é lindo e muito bem feito. O aço é pesado, passando confiança na qualidade.",
    images: [],
    verified: true,
  },
  {
    id: "11",
    userName: "Luciana A.",
    rating: 5,
    date: "Há 2 semanas",
    purchaseDate: "7 de jan",
    deliveryDate: "15 de jan",
    comment:
      "Melhor investimento em skincare que fiz! Uso diariamente pela manhã e meu rosto fica com aspecto descansado.",
    images: [],
    verified: true,
    sellerReply: "Ficamos muito felizes em saber! O uso matinal realmente faz diferença no combate ao inchaço. ✨",
  },
  {
    id: "12",
    userName: "Daniela S.",
    rating: 4,
    date: "Há 3 semanas",
    purchaseDate: "3 de jan",
    deliveryDate: "11 de jan",
    comment:
      "Gostei bastante do produto. É bem gelado na pele, muito bom para desinchar. Só esperava que a bolsinha fosse um pouco maior.",
    images: [],
    verified: true,
  },
  {
    id: "13",
    userName: "Aline M.",
    rating: 5,
    date: "Há 3 semanas",
    purchaseDate: "2 de jan",
    deliveryDate: "10 de jan",
    comment:
      "Produto maravilhoso! Funciona muito bem para massagem e drenagem facial. Já sinto diferença na firmeza da pele.",
    images: [],
    verified: true,
  },
  {
    id: "14",
    userName: "Carolina P.",
    rating: 5,
    date: "Há 3 semanas",
    purchaseDate: "1 de jan",
    deliveryDate: "9 de jan",
    comment: "Adorei! Comprei depois de ver em vários lugares e não me arrependo. A qualidade é realmente superior.",
    images: [],
    verified: true,
  },
  {
    id: "15",
    userName: "Roberta L.",
    rating: 5,
    date: "Há 3 semanas",
    purchaseDate: "30 de dez",
    deliveryDate: "7 de jan",
    comment:
      "Excelente custo-benefício! O produto é idêntico às fotos. Uso todos os dias e já virou parte da minha rotina de cuidados.",
    images: [],
    verified: true,
    sellerReply:
      "Que bom que o produto se tornou parte da sua rotina! Consistência é a chave para ótimos resultados. 💖",
  },
  {
    id: "16",
    userName: "Priscila V.",
    rating: 5,
    date: "Há 4 semanas",
    purchaseDate: "28 de dez",
    deliveryDate: "5 de jan",
    comment:
      "Produto top! Chegou bem embalado e super rápido. A qualidade do material é excelente, não arranha nem oxida.",
    images: [],
    verified: true,
  },
]

export default function Home() {
  return (
    <>
      <Header />
      <ProductPageClient product={product} reviews={reviews} relatedProducts={[]} />
    </>
  )
}
