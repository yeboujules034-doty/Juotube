"use client"

import { useEffect, useRef, useState } from "react"
import { Send, Bot } from "lucide-react"
import { jokes, botReplies } from "@/lib/juot-data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Message = {
  id: number
  author: "me" | "bot"
  text: string
}

let messageId = 2

const initialMessages: Message[] = [
  { id: 0, author: "bot", text: "Salut ! Je suis JuotBot 🤖 Écris-moi un truc, je réponds toujours (souvent n'importe quoi)." },
  { id: 1, author: "bot", text: "Astuce : dis « blague » si tu veux rigoler un coup. 😄" },
]

export function Juotchat({ username }: { username: string }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [draft, setDraft] = useState("")
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const jokeIndex = useRef(0)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, typing])

  function botRespond(userText: string) {
    setTyping(true)
    const wantsJoke = /blague|rire|rigol|drôle|drole|haha/i.test(userText)
    window.setTimeout(() => {
      let reply: string
      if (wantsJoke) {
        reply = jokes[jokeIndex.current % jokes.length]
        jokeIndex.current += 1
      } else {
        // Mélange : parfois une blague, parfois une réponse générique.
        const pickJoke = Math.random() < 0.5
        if (pickJoke) {
          reply = jokes[jokeIndex.current % jokes.length]
          jokeIndex.current += 1
        } else {
          reply = botReplies[Math.floor(Math.random() * botReplies.length)]
        }
      }
      setMessages((prev) => [...prev, { id: messageId++, author: "bot", text: reply }])
      setTyping(false)
    }, 900)
  }

  function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setMessages((prev) => [...prev, { id: messageId++, author: "me", text }])
    setDraft("")
    botRespond(text)
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 px-1 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15">
          <Bot className="h-5 w-5 text-primary" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-lg font-semibold leading-tight">JuotBot</h1>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="inline-block h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            En ligne
          </p>
        </div>
      </header>

      {/* Fil de discussion */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto rounded-3xl bg-card p-4 ring-1 ring-border"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn("flex", m.author === "me" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[80%] text-pretty rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                m.author === "me"
                  ? "rounded-br-sm bg-primary text-primary-foreground"
                  : "rounded-bl-sm bg-muted text-foreground",
              )}
            >
              {m.author === "bot" && (
                <span className="mb-0.5 block text-xs font-medium text-primary">JuotBot 🤖</span>
              )}
              {m.author === "me" && (
                <span className="mb-0.5 block text-xs font-medium text-primary-foreground/80">
                  {username}
                </span>
              )}
              {m.text}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-muted px-4 py-3">
              <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.3s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.15s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60" />
            </div>
          </div>
        )}
      </div>

      {/* Saisie */}
      <form onSubmit={sendMessage} className="mt-3 flex items-center gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Écris un message..."
          aria-label="Message"
          className="h-12 flex-1 rounded-2xl bg-card px-4 text-sm outline-none ring-1 ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
        />
        <Button
          type="submit"
          size="icon"
          aria-label="Envoyer"
          className="h-12 w-12 shrink-0 rounded-2xl"
          disabled={!draft.trim()}
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </Button>
      </form>
    </div>
  )
}
