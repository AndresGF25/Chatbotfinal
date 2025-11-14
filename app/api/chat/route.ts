import { type NextRequest, NextResponse } from "next/server"
import { corregirTexto, obtenerRespuesta } from "@/lib/football-ai"
import { analizarSentimientoAvanzado } from "@/lib/nlp-sentiment-analyzer"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Mensaje vacío" }, { status: 400 })
    }

    const textoCorregido = corregirTexto(message)
    const resultadoSentimiento = analizarSentimientoAvanzado(textoCorregido)

    // Convertir resultado a formato compatible
    const sentimiento = {
      sentiment: resultadoSentimiento.sentimiento,
      polaridad: resultadoSentimiento.polaridad,
      confianza: resultadoSentimiento.confianza,
      tokensPositivos: resultadoSentimiento.tokensPositivos,
      tokensNegativos: resultadoSentimiento.tokensNegativos,
    }

    const respuesta = await obtenerRespuesta(textoCorregido)

    return NextResponse.json({
      response: respuesta,
      sentiment: sentimiento,
    })
  } catch (error) {
    console.error("[v0-ERROR]", error)
    return NextResponse.json({ response: "Error al procesar la solicitud", sentiment: null }, { status: 500 })
  }
}
