"use client"

import { useState } from "react"
import { Play, MessageCircle, User } from "lucide-react"
import { Divertissement } from "@/components/divertissement"
import { Juotchat } from "@/components/juotchat"
import { MonEspace } from "@/components/mon-espace"
import { cn } from "@/lib/utils"

type Tab = "home" | "chat" | "profile"

const tabs: { id: Tab; label: string; icon: typeof Play }[] = [
  { id: "home", label: "Accueil", icon: Play },
  { id: "chat", label: "Juotchat", icon: MessageCircle },
  { id: "profile", label: "Mon espace", icon: User },
]

export function JuotApp() {
  const [tab, setTab] = useState<Tab>("home")
  const [username, setUsername] = useState("Toi")

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-background shadow-xl">
      {/* Barre de titre */}
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <span className="text-xl font-bold tracking-tight">
          Juot<span className="text-primary">.</span>
        </span>
        <span className="text-sm text-muted-foreground">@{username}</span>
      </div>

      {/* Contenu */}
      <div
        className={cn(
          "flex-1 px-4 py-5",
          tab === "chat" && "flex min-h-0 flex-col overflow-hidden",
        )}
      >
        {tab === "home" && <Divertissement />}
        {tab === "chat" && <Juotchat username={username} />}
        {tab === "profile" && (
          <MonEspace username={username} onChangeUsername={setUsername} />
        )}
      </div>

      {/* Navigation inférieure */}
      <nav className="sticky bottom-0 grid grid-cols-3 border-t border-border bg-card/95 backdrop-blur">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className={cn("h-5 w-5", active && "fill-primary/15")} aria-hidden="true" />
              {label}
            </button>
          )
        })}
      </nav>
    </main>
  )
}
