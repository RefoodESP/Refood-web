"use client"

import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const photos = [
  { src: "/images/galeria/equipo-cocina.jpg", alt: "Equipo de voluntarias y voluntarios con delantales de ReFood en la cocina del núcleo" },
  { src: "/images/galeria/donacion-navidad.jpg", alt: "Dos voluntarios celebran una gran donación de aceite, conservas y turrones" },
  { src: "/images/galeria/caja-verduras.jpg", alt: "Caja de verduras y frutas rescatadas lista para el reparto" },
  { src: "/images/galeria/stand-plaza.jpg", alt: "Punto informativo de ReFood Tetuán en una plaza del barrio" },
  { src: "/images/galeria/evento-colaboradora.jpg", alt: "Colaboradora sonriente con el cartel de ReFood Tetuán en un evento" },
  { src: "/images/galeria/preparacion-tuppers.jpg", alt: "Voluntarias preparando raciones de comida en recipientes" },
  { src: "/images/galeria/encuentro-vecinal.jpg", alt: "Encuentro vecinal con comida compartida en el local de ReFood" },
  { src: "/images/galeria/mesa-acogida.jpg", alt: "Dos voluntarios en la mesa de acogida con el cartel de ReFood Tetuán" },
  { src: "/images/galeria/charla.jpg", alt: "Voluntario presentando ReFood en una charla" },
  { src: "/images/galeria-alfonso-puras.jpg", alt: "Voluntario con delantal de colaborador de ReFood" },
  { src: "/images/galeria-cargando-alimentos.jpg", alt: "Voluntario cargando alimentos" },
  { src: "/images/galeria-voluntariado-3.jpg", alt: "Voluntaria distribuyendo comida en recipientes azules" },
  { src: "/images/galeria-voluntariado-4.jpg", alt: "Voluntaria repartiendo alimentos en contenedores" },
]

export function PhotoGallery() {
  return (
    <Carousel opts={{ align: "start", loop: true }} className="mx-auto w-full" aria-label="Galería de fotos de ReFood">
      <CarouselContent className="-ml-4">
        {photos.map((photo) => (
          <CarouselItem key={photo.src} className="basis-1/2 pl-4 md:basis-1/3 lg:basis-1/4">
            <div className="relative aspect-square overflow-hidden">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-2 border-border bg-background/90 sm:-left-5" />
      <CarouselNext className="right-2 border-border bg-background/90 sm:-right-5" />
    </Carousel>
  )
}
