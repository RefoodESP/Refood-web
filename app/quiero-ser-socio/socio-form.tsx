"use client"

import { useActionState } from "react"
import { submitSocioForm, type SocioFormState } from "./actions"
import { FormSuccess } from "@/components/form-success"
import { PrivacyNotice } from "@/components/privacy-notice"

const initialState: SocioFormState = { status: "idle" }

export function SocioForm() {
  const [state, formAction, isPending] = useActionState(submitSocioForm, initialState)

  if (state.status === "success") {
    return (
      <FormSuccess
        title="¡Gracias por hacerte socio/a!"
        message="Hemos recibido tu solicitud de alta. Te hemos enviado un email de confirmación con las instrucciones para programar tu transferencia mensual a ReFood."
        whatsappme={state.whatsappme}
        whatsappLabel="Escribir al equipo de socios"
        mailtoUrl={state.mailtoUrl}
        delivery={state.delivery}
      />
    )
  }

  return (
    <div className="bg-muted p-8">
      <h2 className="text-foreground mb-6 text-2xl">Formulario de alta</h2>

      {state.status === "error" && (
        <div className="mb-6 p-4 bg-destructive/10 border-2 border-destructive text-destructive normal-case">
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-6">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <div>
          <label htmlFor="nombre" className="block text-foreground font-semibold mb-2">
            Nombre completo *
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            required
            className="w-full px-4 py-3 bg-background border-2 border-border focus:border-primary outline-none transition-colors"
            placeholder="Tu nombre"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-foreground font-semibold mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 bg-background border-2 border-border focus:border-primary outline-none transition-colors"
            placeholder="tu@email.com"
          />
        </div>

        <div>
          <label htmlFor="telefono" className="block text-foreground font-semibold mb-2">
            Teléfono
          </label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            className="w-full px-4 py-3 bg-background border-2 border-border focus:border-primary outline-none transition-colors"
            placeholder="600 000 000"
          />
        </div>

        <div>
          <label htmlFor="dni" className="block text-foreground font-semibold mb-2">
            DNI/NIE *
          </label>
          <input
            type="text"
            id="dni"
            name="dni"
            required
            className="w-full px-4 py-3 bg-background border-2 border-border focus:border-primary outline-none transition-colors"
            placeholder="12345678A"
          />
        </div>

        <div>
          <label htmlFor="direccion" className="block text-foreground font-semibold mb-2">
            Dirección postal
          </label>
          <input
            type="text"
            id="direccion"
            name="direccion"
            className="w-full px-4 py-3 bg-background border-2 border-border focus:border-primary outline-none transition-colors"
            placeholder="Calle, número, código postal, ciudad"
          />
        </div>

        <section aria-labelledby="transferencia-titulo" className="bg-background border-l-4 border-primary p-5">
          <h3 id="transferencia-titulo" className="text-foreground text-lg normal-case mb-3">
            Cómo hacer tu aportación mensual
          </h3>
          <p className="text-foreground/70 normal-case text-sm mb-3">
            Tras enviar el formulario, programa una transferencia periódica desde tu banco:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-foreground/80 normal-case text-sm">
            <li>
              En tu banca online o app, entra en «Transferencias» y elige «Transferencia periódica» (o
              «programada»).
            </li>
            <li>
              Beneficiario: <strong>Asociación ReFood España</strong>
              <br />
              IBAN: <span className="font-mono font-semibold">ES86 0049 6976 2524 1003 8471</span>
            </li>
            <li>Importe: 10 euros o la cantidad que prefieras. Periodicidad: mensual.</li>
            <li>
              Concepto: <strong>Socio ReFood - tu nombre</strong>
            </li>
            <li>Elige la fecha de inicio y confirma. Puedes cambiarla o cancelarla cuando quieras.</li>
          </ol>
          <p className="text-foreground/60 normal-case text-xs mt-3">
            Te enviaremos estas instrucciones también por email.
          </p>
        </section>

        <div className="flex items-start gap-3">
          <input type="checkbox" id="privacidad" name="privacidad" required className="mt-1" />
          <label htmlFor="privacidad" className="text-sm text-foreground/70 normal-case">
            Acepto la política de privacidad y autorizo el tratamiento de mis datos para la gestión de
            mi condición de socio/a de ReFood España.
          </label>
        </div>

        <PrivacyNotice />

        <button type="submit" disabled={isPending} className="btn-refood w-full justify-center disabled:opacity-60">
          {isPending ? "Enviando..." : "Darme de alta como socio/a"}
        </button>

        <p className="text-sm text-foreground/50 normal-case text-center">
          Recibirás un email de confirmación con los detalles de tu alta.
        </p>
      </form>
    </div>
  )
}
