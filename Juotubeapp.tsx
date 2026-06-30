import React from 'react'

export default function JuotubeApp() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur px-4 py-3 sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-red-600 text-2xl font-bold tracking-tighter">🎬 juotube</span>
        </div>
        <div className="w-full max-w-md mx-4">
          <input 
            type="search" 
            placeholder="Rechercher sur juotube..." 
            className="w-full bg-zinc-800 border border-zinc-700 rounded-full px-4 py-1.5 text-sm focus:outline-none focus:border-red-600"
          />
        </div>
        <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold text-sm">
          J
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center py-20">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-4">
            Application de divertissement interactif
          </h1>
          <p className="text-zinc-400 max-w-xl mx-auto text-lg">
            Votre interface est prête. Vous pouvez maintenant y connecter vos flux vidéo ou coller directement le code généré par v0.app.
          </p>
        </div>
      </main>
    </div>
  )
}
