interface SentimentoDetallado {
  sentiment: string
  polaridad: number
  confianza?: number
  tokensPositivos?: string[]
  tokensNegativos?: string[]
}

export function SentimentBadge({ sentiment }: { sentiment: SentimentoDetallado }) {
  const getSentimentColor = (sent: string) => {
    if (sent === "POSITIVO") return "bg-green-500/20 text-green-300 border-green-500/50"
    if (sent === "NEGATIVO") return "bg-red-500/20 text-red-300 border-red-500/50"
    return "bg-gray-500/20 text-gray-300 border-gray-500/50"
  }

  return (
    <div className="space-y-2">
      {/* Badge principal con sentimiento */}
      <div className={`text-xs border rounded px-2 py-1 w-fit ${getSentimentColor(sentiment.sentiment)}`}>
        {sentiment.sentiment} (Polaridad: {sentiment.polaridad.toFixed(2)})
        {sentiment.confianza && ` | Confianza: ${sentiment.confianza.toFixed(0)}%`}
      </div>

      {/* Mostrar tokens positivos y negativos si existen */}
      {sentiment.tokensPositivos && sentiment.tokensPositivos.length > 0 && (
        <div className="text-xs text-green-300">✅ Positivos: {sentiment.tokensPositivos.join(", ")}</div>
      )}
      {sentiment.tokensNegativos && sentiment.tokensNegativos.length > 0 && (
        <div className="text-xs text-red-300">❌ Negativos: {sentiment.tokensNegativos.join(", ")}</div>
      )}
    </div>
  )
}
