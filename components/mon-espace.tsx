"use client"

import { useState } from "react"
import { Pencil, Check, X, Heart, Video, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode
  value: string
  label: string
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl bg-card p-4 ring-1 ring-border">
      <span className="text-primary">{icon}</span>
      <span className="text-lg font-semibold leading-none">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

export function MonEspace({
  username,
  onChangeUsername,
}: {
  username: string
  onChangeUsername: (name: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(username)

  function save() {
    const trimmed = value.trim()
    if (trimmed) {
      onChangeUsername(trimmed)
      setEditing(false)
    }
  }

  function cancel() {
    setValue(username)
    setEditing(false)
  }

  const initial = username.charAt(0).toUpperCase()

  return (
    <div className="flex flex-col gap-5">
      <header className="px-1">
        <h1 className="text-2xl font-semibold tracking-tight">Mon espace</h1>
        <p className="text-sm text-muted-foreground">Ton coin perso sur Juot.</p>
      </header>

      {/* Carte de profil */}
      <div className="flex flex-col items-center gap-4 rounded-3xl bg-card p-6 ring-1 ring-border">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-semibold text-primary-foreground">
          {initial}
        </div>

        {editing ? (
          <div className="flex w-full max-w-xs items-center gap-2">
            <input
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") save()
                if (e.key === "Escape") cancel()
              }}
              aria-label="Nouveau pseudo"
              maxLength={20}
              className="h-11 flex-1 rounded-xl bg-muted px-3 text-center text-base font-medium outline-none ring-1 ring-border focus:ring-2 focus:ring-primary"
            />
            <Button size="icon" aria-label="Valider" className="h-11 w-11 shrink-0 rounded-xl" onClick={save}>
              <Check className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              aria-label="Annuler"
              className="h-11 w-11 shrink-0 rounded-xl"
              onClick={cancel}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="text-center">
              <h2 className="text-xl font-semibold">{username}</h2>
              <p className="text-sm text-muted-foreground">Membre Juot depuis aujourd&apos;hui</p>
            </div>
            <Button
              variant="secondary"
              className="rounded-xl"
              onClick={() => {
                setValue(username)
                setEditing(true)
              }}
            >
              <Pencil className="mr-1 h-4 w-4" aria-hidden="true" />
              Modifier le pseudo
            </Button>
          </div>
        )}
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-3 gap-3">
        <Stat icon={<Video className="h-5 w-5" aria-hidden="true" />} value="128" label="Vidéos vues" />
        <Stat icon={<Heart className="h-5 w-5" aria-hidden="true" />} value="342" label="Cœurs" />
        <Stat icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} value="57" label="Messages" />
      </div>

      <div className="rounded-3xl bg-accent p-5 text-accent-foreground">
        <p className="text-sm font-medium">Bienvenue sur Juot, {username} ! 👋</p>
        <p className="mt-1 text-sm text-accent-foreground/80">
          Regarde des vidéos, papote avec JuotBot et reviens quand tu veux.
        </p>
      </div>
    </div>
  )
}
