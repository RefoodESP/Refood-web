"use client"

import { useRef } from "react"
import { ArrowRight, ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Mail } from "lucide-react"

interface PressItem {
  title: string
  outlet: string
  date: string
  logo?: string
  url?: string
  note?: string
}

const pressItems: PressItem[] = [
  {
    title: "Reportaje en Espejo Público",
    outlet: "Antena 3",
    date: "Febrero 2023",
    logo: "/images/medios/antena3.png",
    note: "Emisión televisiva sobre nuestra labor en Madrid.",
  },
  {
    title:
      "Descubre Refood, un proyecto que trabaja por crear barrios con cero desperdicio de alimentos y un tejido comunitario fuerte",
    outlet: "Cadena SER",
    date: "Enero 2023",
    logo: "/images/medios/cadenaser.png",
    url: "https://twitter.com/HoyxHoyMadrid/status/1618603266723483651",
  },
  {
    title: "Entrevista en Las Mañanas por el Día Internacional contra el Desperdicio Alimentario",
    outlet: "RNE",
    date: "Septiembre 2022",
    url: "https://www.rtve.es/play/audios/las-mananas-de-rne-con-inigo-alfonso/dia-mundial-contra-desperdicio-alimentos/6702603/",
  },
  {
    title: "Refood, jóvenes al rescate de comida en el norte de Madrid",
    outlet: "El Confidencial",
    date: "Enero 2022",
    logo: "/images/medios/elconfidencial.png",
    url: "https://www.elconfidencial.com/espana/madrid/2022-01-21/jovenes-rescate-comida-norte-madrid_3361124/",
  },
  {
    title: "Reportaje en Te lo vas a comer",
    outlet: "La Sexta",
    date: "Septiembre 2021",
    logo: "/images/medios/lasexta.jpg",
    url: "https://www.lasexta.com/programas/te-lo-vas-a-comer/testimonio-mujer-usuaria-asociacion-refood-momentos-mas-duros-unicos-que-han-estado-son-ellos_20210923614c6e7a1d28e9000199df10.html",
  },
  {
    title: "Entrevista en La Campana",
    outlet: "Toro TV",
    date: "Junio 2021",
    logo: "/images/medios/eltorotv.png",
    url: "https://www.youtube.com/watch?v=NWXNNRdUSZQ",
  },
  {
    title: "Focus Group: Voluntariado en tiempos de Instagram",
    outlet: "Gen Playz (RTVE)",
    date: "Mayo 2021",
    url: "https://www.rtve.es/play/videos/gen-playz/focus-group-voluntariado-tiempos-instagram/5919434/",
  },
  {
    title: "Refood: combatiendo el hambre a través del rescate de excedentes alimentarios",
    outlet: "El Mundo",
    date: "Mayo 2021",
    logo: "/images/medios/elmundo.png",
    url: "https://www.elmundo.es/madrid/2021/05/31/60b3816421efa0cc428b45c8.html",
  },
  {
    title: "Reportaje en Liarla Pardo",
    outlet: "La Sexta",
    date: "Mayo 2021",
    logo: "/images/medios/lasexta.jpg",
    url: "https://www.lasexta.com/programas/liarla-pardo/reportajes/dar-comida-quienes-mas-necesitan-evitando-que-acabe-basura-asi-labor-solidaria-refood-tetuan_20210502608ed7435e5adb00010090a3.html",
  },
  {
    title: "Al rescate de ocho millones de toneladas de comida",
    outlet: "El País",
    date: "Abril 2021",
    logo: "/images/medios/elpais.png",
    url: "https://elpais.com/sociedad/pienso-luego-actuo/2021-04-04/al-rescate-de-ocho-millones-de-toneladas-de-comida.html",
  },
  {
    title: "Entrevista en La Brújula de Madrid",
    outlet: "Onda Cero",
    date: "Marzo 2021",
    logo: "/images/medios/ondacero.png",
    url: "https://www.ondacero.es/emisoras/comunidad-madrid/madrid/audios-podcast/brujula-madrid/brujula-madrid-03032021_20210303603fdf010bd46700014dea1b.html",
  },
  {
    title: "Reportaje en Más vale tarde",
    outlet: "La Sexta",
    date: "Diciembre 2020",
    logo: "/images/medios/lasexta.jpg",
    note: "Emisión televisiva en directo.",
  },
  {
    title: "Llega a Madrid el Proyecto ReFood",
    outlet: "El Salto",
    date: "Mayo 2019",
    logo: "/images/medios/elsaltodiario.png",
    url: "https://www.elsaltodiario.com/consumo-que-suma/proyecto-refood-madrid",
  },
  {
    title: "Rescatando el excedente de alimentos no servidos en los negocios",
    outlet: "Tetuán 30 días",
    date: "Abril 2019",
    logo: "/images/medios/tetuan30dias.png",
    url: "https://www.tetuan30dias.com/actualidad/rescatando-excedente-alimentos-no-servidos-negocios",
  },
]

const memorias = [
  { year: "2025", file: "/docs/memoria-2025.pdf", highlight: "Última memoria" },
  { year: "2024", file: "/docs/memoria-2024.pdf", highlight: "Utilidad Pública" },
  { year: "2023", file: "/docs/memoria-2023.pdf" },
  { year: "2022", file: "/docs/memoria-2022.pdf" },
  { year: "2021", file: "/docs/memoria-2021.pdf" },
  { year: "2020", file: "/docs/memoria-2020.pdf" },
]

function OutletLogo({ item }: { item: PressItem }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-background">
      {item.logo ? (
        <img
          src={item.logo || "/placeholder.svg"}
          alt={`Logo de ${item.outlet}`}
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
          loading="lazy"
        />
      ) : (
        <span className="text-xs font-bold text-foreground" aria-hidden="true">
          {item.outlet.includes("RTVE") || item.outlet === "RNE" ? "RTVE" : item.outlet.slice(0, 3)}
        </span>
      )}
    </div>
  )
}

export function News() {
  const trackRef = useRef<HTMLUListElement>(null)

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector("li")
    const step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth
    track.scrollBy({ left: step * direction, behavior: "smooth" })
  }

  return (
    <section id="noticias" className="py-20 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center gap-6 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div>
            <span className="label-text text-primary mb-4 block">Prensa</span>
            <h2 className="text-foreground mb-4">ReFood en los medios</h2>
            <div className="divider-refood mx-auto sm:mx-0" />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              className="rounded-full border border-border bg-background p-2 shadow-sm hover:bg-muted"
              aria-label="Ver anterior"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              className="rounded-full border border-border bg-background p-2 shadow-sm hover:bg-muted"
              aria-label="Ver siguiente"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>

        <div className="relative mb-12" role="region" aria-roledescription="carrusel" aria-label="ReFood en los medios">
          <ul
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:thin]"
          >
            {pressItems.map((item) => (
              <li
                key={`${item.outlet}-${item.title}`}
                className="card-refood flex w-[85%] shrink-0 snap-start flex-col gap-3 p-5 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="flex items-center gap-3">
                  <OutletLogo item={item} />
                  <div>
                    <span className="label-text block text-primary">{item.outlet}</span>
                    <span className="text-sm text-muted-foreground normal-case">{item.date}</span>
                  </div>
                </div>
                <h3 className="font-sans text-base font-semibold leading-snug tracking-normal text-foreground normal-case">
                  {item.title}
                </h3>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline normal-case"
                  >
                    Ver publicación
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(se abre en una pestaña nueva)</span>
                  </a>
                ) : (
                  <p className="mt-auto text-sm text-foreground/60 normal-case">{item.note}</p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-16 grid items-center gap-8 md:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden">
            <img
              src="/images/medios/entrevista-radio.jpg"
              alt="Voluntario de ReFood sonriendo durante una entrevista de radio en la calle"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="border-l-4 border-primary pl-6">
            <span className="label-text text-primary mb-3 flex items-center gap-2">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contacto para medios
            </span>
            <h3 className="text-foreground mb-3">¿Quieres contar nuestra historia?</h3>
            <p className="text-foreground/70 mb-5 normal-case">
              Si eres periodista o trabajas en un medio y quieres cubrir nuestras rutas, visitar un núcleo o
              entrevistar al equipo, escríbenos y te responderemos lo antes posible.
            </p>
            <a
              href="mailto:comunicacion@refoodesp.org"
              className="inline-flex items-center gap-2 text-lg font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary normal-case"
            >
              comunicacion@refoodesp.org
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div id="memorias" className="scroll-mt-24 bg-background p-8 rounded-xl border border-border">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-6 w-6 text-primary" aria-hidden="true" />
            <h3 className="text-foreground normal-case">Memorias y documentos</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-8 normal-case">
            ReFood España (CIF G88486006) es una asociación declarada de Utilidad Pública desde 2024. Para
            certificados o información financiera adicional, escribe a{" "}
            <a href="mailto:financiacion@refoodesp.org" className="text-primary font-semibold hover:underline">
              financiacion@refoodesp.org
            </a>
            .
          </p>

          <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {memorias.map((doc) => (
              <li key={doc.year}>
                <a
                  href={doc.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-lg bg-muted transition-colors hover:bg-primary/10"
                >
                  <div className="flex aspect-[16/9] items-center justify-center overflow-hidden bg-foreground/5">
                    <img
                      src={`/images/memorias/memoria-${doc.year}.jpg`}
                      alt={`Portada de la Memoria Anual ${doc.year}`}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center gap-3 p-4">
                  <Download
                    className="h-5 w-5 text-primary group-hover:scale-110 transition-transform"
                    aria-hidden="true"
                  />
                  <span className="flex-1">
                    <span className="text-foreground text-sm font-medium normal-case block">
                      Memoria Anual {doc.year}
                    </span>
                    <span className="label-text text-muted-foreground text-xs">
                      PDF{doc.highlight ? ` · ${doc.highlight}` : ""}
                    </span>
                  </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
