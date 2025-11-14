"use client"

import type { ReactNode } from "react"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  sentiment?: {
    sentiment: string
    polaridad: number
  }
}

interface StatsPanelProps {
  messages: Message[]
}

export function StatsPanel({ messages }: StatsPanelProps) {
  const sentimentMessages = messages.filter((msg) => msg.role === "assistant" && msg.sentiment)

  const totalMessages = sentimentMessages.length
  const positiveCount = sentimentMessages.filter((msg) => msg.sentiment?.sentiment === "POSITIVO").length
  const negativeCount = sentimentMessages.filter((msg) => msg.sentiment?.sentiment === "NEGATIVO").length
  const neutralCount = totalMessages - positiveCount - negativeCount

  const averagePolaridad =
    totalMessages > 0
      ? (sentimentMessages.reduce((sum, msg) => sum + (msg.sentiment?.polaridad || 0), 0) / totalMessages).toFixed(2)
      : "0.00"

  const getSentimentColor = (sentiment: string): string => {
    switch (sentiment) {
      case "POSITIVO":
        return "text-green-400 bg-green-900/20"
      case "NEGATIVO":
        return "text-red-400 bg-red-900/20"
      default:
        return "text-yellow-400 bg-yellow-900/20"
    }
  }

  const getSentimentIcon = (sentiment: string): ReactNode => {
    switch (sentiment) {
      case "POSITIVO":
        return <TrendingUp size={16} />
      case "NEGATIVO":
        return <TrendingDown size={16} />
      default:
        return <Minus size={16} />
    }
  }

  return (
    <div className="bg-slate-900/50 rounded-lg border border-green-900/20 p-4 space-y-4">
      <h2 className="text-lg font-bold text-green-300">📊 Análisis de Sentimientos</h2>

      {/* Resumen General */}
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="bg-slate-800/50 p-3 rounded border border-green-900/30">
          <div className="text-gray-400 text-xs">Total de Mensajes</div>
          <div className="text-green-400 font-bold text-lg">{totalMessages}</div>
        </div>
        <div className="bg-slate-800/50 p-3 rounded border border-green-900/30">
          <div className="text-gray-400 text-xs">Polaridad Promedio</div>
          <div className="text-green-400 font-bold text-lg">{averagePolaridad}</div>
        </div>
      </div>

      {/* Distribución de Sentimientos */}
      <div className="space-y-2">
        <div className="text-sm font-semibold text-green-200">Distribución:</div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-green-400 flex items-center gap-2">
              <TrendingUp size={14} /> Positivos
            </span>
            <span className="font-bold">{positiveCount}</span>
          </div>
          <div className="w-full bg-slate-800/50 rounded h-1.5 overflow-hidden">
            <div
              className="bg-green-500 h-full transition-all"
              style={{
                width: `${totalMessages > 0 ? (positiveCount / totalMessages) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-red-400 flex items-center gap-2">
              <TrendingDown size={14} /> Negativos
            </span>
            <span className="font-bold">{negativeCount}</span>
          </div>
          <div className="w-full bg-slate-800/50 rounded h-1.5 overflow-hidden">
            <div
              className="bg-red-500 h-full transition-all"
              style={{
                width: `${totalMessages > 0 ? (negativeCount / totalMessages) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-yellow-400 flex items-center gap-2">
              <Minus size={14} /> Neutrales
            </span>
            <span className="font-bold">{neutralCount}</span>
          </div>
          <div className="w-full bg-slate-800/50 rounded h-1.5 overflow-hidden">
            <div
              className="bg-yellow-500 h-full transition-all"
              style={{
                width: `${totalMessages > 0 ? (neutralCount / totalMessages) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Historial de Sentimientos */}
      <div className="space-y-2 pt-2 border-t border-green-900/20">
        <div className="text-sm font-semibold text-green-200">Últimos Sentimientos:</div>
        <div className="space-y-1.5 max-h-64 overflow-y-auto">
          {sentimentMessages.length === 0 ? (
            <div className="text-xs text-gray-400 italic">
              Sin sentimientos aún. Continúa escribiendo para ver el análisis.
            </div>
          ) : (
            sentimentMessages
              .slice()
              .reverse()
              .slice(0, 10)
              .map((msg) => (
                <div
                  key={msg.id}
                  className={`text-xs p-2 rounded flex items-center gap-2 ${getSentimentColor(
                    msg.sentiment?.sentiment || "NEUTRO",
                  )}`}
                >
                  {getSentimentIcon(msg.sentiment?.sentiment || "NEUTRO")}
                  <div className="flex-1">
                    <div className="font-semibold">{msg.sentiment?.sentiment || "NEUTRO"}</div>
                    <div className="text-xs opacity-75">Polaridad: {msg.sentiment?.polaridad.toFixed(2)}</div>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  )
}
