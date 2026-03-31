import { useEffect, useState } from 'react'
import styles from './banner.module.css'
import axios from '../../axios'
import { api_key, imgurl } from '../../constant'
import { useWatchlist } from '../../context/WatchlistContext'

export default function Banner({ onWatch }: { onWatch: (movie: any, key: string) => void }) {
  const [movie, setMovie] = useState<any>(null)
  const { addToWatchlist, isInWatchlist } = useWatchlist()

  useEffect(() => {
    axios.get(`trending/movie/week?api_key=${api_key}`).then((res) => {
      const num = Math.floor(Math.random() * 20)
      setMovie(res.data.results[num])
    })
  }, [])

  function handlePlay() {
    if (!movie) return
    axios.get(`movie/${movie.id}/videos?api_key=${api_key}`).then((res) => {
      const trailer = res.data.results.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube')
      if (trailer) onWatch(movie, trailer.key)
    })
  }

  return (
    <div className={styles.banner} style={{ backgroundImage: `url(${movie ? imgurl + movie.backdrop_path : ''})` }}>
      <div className={styles.content}>
        <h1 className={styles.title}>{movie?.title}</h1>
        <div className={styles.bannerButtons}>
          <button className={styles.playButton} onClick={handlePlay}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 3L19 12L5 21V3Z" fill="black" /></svg>
            Play
          </button>
          <button className={styles.myListButton} onClick={() => movie && addToWatchlist(movie)}>
            {isInWatchlist(movie?.id) ? '✓ In My List' : '+ My List'}
          </button>
        </div>
        <p className={styles.description}>{movie?.overview}</p>
      </div>
      <div className={styles.fadeBottom} />
    </div>
  )
}
