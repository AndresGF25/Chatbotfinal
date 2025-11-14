import { SentimentBadge } from "./sentiment-badge"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  sentiment?: {
    sentiment: string
    polaridad: number
  }
}

export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user"

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs lg:max-w-md ${
          isUser
            ? "bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg rounded-tr-none"
            : "bg-slate-800 text-gray-100 rounded-lg rounded-tl-none border border-green-900/30"
        } p-3.5 space-y-2`}
      >
        <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.content}</div>
        {message.sentiment && <SentimentBadge sentiment={message.sentiment} />}
      </div>
    </div>
  )
}
