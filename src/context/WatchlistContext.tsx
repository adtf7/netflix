import { createContext, useContext, useState } from 'react'

const WatchlistContext = createContext<any>(null)

export function WatchlistProvider({ children }: { children: any }) {
  const [watchlist, setWatchlist] = useState<any[]>(() => {
    const saved = localStorage.getItem('watchlist')
    return saved ? JSON.parse(saved) : []
  })

  function addToWatchlist(movie: any) {
    if (watchlist.find((m) => m.id === movie.id)) return
    const updated = [...watchlist, movie]
    setWatchlist(updated)
    localStorage.setItem('watchlist', JSON.stringify(updated))
  }

  function removeFromWatchlist(id: number) {
    const updated = watchlist.filter((m) => m.id !== id)
    setWatchlist(updated)
    localStorage.setItem('watchlist', JSON.stringify(updated))
  }

  function isInWatchlist(id: number) {
    return !!watchlist.find((m) => m.id === id)
  }

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  )
}

export function useWatchlist() {
  return useContext(WatchlistContext)
}
