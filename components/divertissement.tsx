"use client"

import { useMemo, useState } from "react"
import { Heart, Eye, Shuffle, Play } from "lucide-react"
import { videos } from "@/lib/juot-data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function formatCount(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".0", "") + " M"
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(".0", "") + " k"
  return String(n)
}

export function Divertissement() {
  const [index, setIndex] = useState(0)
  const [views, setViews] = useState(1240)
  const [likes, setLikes] = useState(87)
  const [liked, setLiked] = useState(false)
  const [pulse, setPulse] = useState(false)

  const video = videos[index]

  const playerStyle = useMemo(
    () => ({
      backgroundColor: `oklch(0.62 0.16 ${video.hue})`,
    }),
    [video.hue],
  )

  function nextVideo() {
    let next = index
    while (next === index && videos.length > 1) {
      next = Math.floor(Math.random() * videos.length)
    }
    setIndex(next)
    setViews((v) => v + Math.floor(Math.random() * 900) + 100)
    setLiked(false)
  }

  function toggleLike() {
    setLiked((prev) => {
      const willLike = !prev
      setLikes((l) => l + (willLike ? Math.floor(Math.random() * 12) + 1 : -1))
      if (willLike) {
        setPulse(true)
        setTimeout(() => setPulse(false), 350)
      }
      return willLike
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="px-1">
        <h1 className="text-2xl font-semibold tracking-tight">Divertissement</h1>
        <p className="text-sm text-muted-foreground">Zappe à l&apos;infini, comme à la télé.</p>
      </header>

      {/* Lecteur vidéo virtuel */}
      <div
        className="relative aspect-[9/12] w-full overflow-hidden rounded-3xl shadow-sm transition-colors duration-500"
        style={playerStyle}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-card/25 backdrop-blur-sm ring-1 ring-card/40">
            <Play className="h-7 w-7 fill-card text-card" aria-hidden="true" />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-10">
          <p className="text-xs font-medium uppercase tracking-wide text-white/80">
            {video.channel}
          </p>
          <h2 className="mt-1 text-balance text-lg font-semibold leading-snug text-white">
            {video.title}
          </h2>
          <p className="mt-1 text-pretty text-sm text-white/85">{video.description}</p>
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
          EN DIRECT
        </span>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-2xl bg-card p-4 ring-1 ring-border">
          <Eye className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
          <div>
            <p className="text-lg font-semibold leading-none">{formatCount(views)}</p>
            <p className="text-xs text-muted-foreground">Vues</p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleLike}
          aria-pressed={liked}
          aria-label="Aimer la vidéo"
          className={cn(
            "flex items-center gap-3 rounded-2xl bg-card p-4 text-left ring-1 ring-border transition-colors",
            liked && "ring-primary",
          )}
        >
          <Heart
            className={cn(
              "h-5 w-5 transition-transform",
              liked ? "fill-primary text-primary" : "text-muted-foreground",
              pulse && "scale-125",
            )}
            aria-hidden="true"
          />
          <div>
            <p className="text-lg font-semibold leading-none">{formatCount(likes)}</p>
            <p className="text-xs text-muted-foreground">Cœurs</p>
          </div>
        </button>
      </div>

      <Button
        size="lg"
        onClick={nextVideo}
        className="h-12 w-full rounded-2xl text-base font-semibold"
      >
        <Shuffle className="mr-1 h-5 w-5" aria-hidden="true" />
        Vidéo suivante 🎲
      </Button>
    </div>
  )
}
