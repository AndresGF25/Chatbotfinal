"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Loader2, BarChart3 } from "lucide-react"
import { ChatMessage } from "@/components/chat-message"
import { StatsPanel } from "@/components/stats-panel"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  sentiment?: {
    sentiment: string
    polaridad: number
  }
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "¡Hola! Soy tu ChatFútbol  . Tengo información de fútbol de TODO EL MUNDO 🌍⚽\n\n📚 Base de datos:\n✅ 50+ Mejores jugadores (Messi, Cristiano, Salah, Mbappé, etc.)\n✅ 100+ Equipos europeos, sudamericanos, asiáticos, africanos\n✅ Todos los países de Sudamérica con sus equipos y jugadores\n✅ Competiciones: Champions League, Libertadores, Eurocopa, Copa América, Mundial\n✅ Corrector inteligente: escribe 'meci' y entiendo 'Messi', 'libertadores' y reconozco 'Copa Libertadores'\n\n🎯 Prueba escribiendo:\n• 'Santa Fe' o 'equipos colombia'\n• 'Mbappé' o 'mbappe'\n• 'Champions League' o 'champions'\n• 'Europa', 'Asia', 'Afrika'\n• 'Gálacticos' o 'mejores jugadores'\n\n¿Qué te gustaría saber? ⚽",
    },
  ])

  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [showStats, setShowStats] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      })

      const data = await response.json()

      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: data.response,
        sentiment: data.sentiment,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error:", error)
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: "Disculpa, ocurrió un error. Intenta de nuevo.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content: "¡Hola de nuevo! ¿En qué puedo ayudarte? ⚽",
      },
    ])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-green-950 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-950/95 to-green-950/95 backdrop-blur border-b border-green-900/30">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">⚽</div>
            <div>
              <h1 className="text-xl font-bold text-white">ChatFútbol </h1>
              <p className="text-xs text-green-200">Con análisis de sentimiento</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowStats(!showStats)}
              className="p-2 hover:bg-green-900/30 rounded-lg transition text-green-200 flex items-center gap-2"
              title="Ver análisis de sentimientos"
            >
              <BarChart3 size={20} />
              <span className="text-sm hidden sm:inline">Sentimientos</span>
            </button>
            <button
              onClick={handleClear}
              className="px-3 py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-200 rounded-lg text-sm transition"
            >
              Limpiar
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-4 p-4">
        {/* Main Chat */}
        <div className="flex-1 flex flex-col">
          {/* Chat Messages */}
          <div className="flex-1 bg-slate-900/50 rounded-lg border border-green-900/20 p-4 mb-4 overflow-y-auto max-h-[calc(100vh-200px)] space-y-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-green-300">
                <Loader2 className="animate-spin" size={16} />
                <span className="text-sm">ChatFútbol está pensando...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta sobre fútbol, equipos, jugadores... (ej: libertadores, meci, equipos colombia)"
              className="flex-1 bg-slate-800/50 border border-green-900/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-500/30 transition"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 disabled:opacity-50 text-white px-4 py-2.5 rounded-lg transition flex items-center gap-2 font-medium"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
            </button>
          </form>
        </div>

        {showStats && (
          <div className="w-full lg:w-80">
            <StatsPanel messages={messages} />
          </div>
        )}
      </div>
    </div>
  )
}
