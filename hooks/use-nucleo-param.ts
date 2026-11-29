"use client"

import { useEffect, useState } from "react"

const NUCLEOS = ["tetuan", "pan-bendito"] as const

export function useNucleoParam() {
  const [nucleo, setNucleo] = useState("")

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("nucleo")
    if (param && (NUCLEOS as readonly string[]).includes(param)) {
      setNucleo(param)
    }
  }, [])

  return [nucleo, setNucleo] as const
}
