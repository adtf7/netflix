import { useEffect, useState } from 'react'
import YouTube from 'react-youtube'
import axios from '../../axios'
import { api_key, imgurl } from '../../constant'
import { useWatchlist } from '../../context/WatchlistContext'
import styles from './modal.module.css'

export default function MovieModal({ movie, onClose, onWatch }: { movie: any, onClose: () => void, onWatch: (movie: any, trailerKey: string) => void }) {
  const [detail, setDetail] = useState<any>(null)
  const [trailerKey, setTrailerKey] = useState<string | null>(null)
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist()
  const inList = isInWatchlist(movie.id)

  useEffect(() => {
    axios.get(`movie/${movie.id}?api_key=${api_key}&append_to_response=videos`).then((res) => {
      setDetail(res.data)
      const trailer = res.data.videos?.results?.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube')
      setTrailerKey(trailer?.key ?? null)
    })
  }, [movie.id])

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>

        <div className={styles.top}>
          {trailerKey
            ? <YouTube videoId={trailerKey} opts={{ width: '100%', height: '100%', playerVars: { autoplay: 1 } }} />
            : <img src={`${imgurl}${movie.backdrop_path}`} alt={movie.title} className={styles.backdrop} />
          }
          <div className={styles.topGradient} />
          <div className={styles.topInfo}>
            <h2 className={styles.movieTitle}>{movie.title}</h2>
            <div className={styles.actions}>
              <button className={styles.playBtn} onClick={() => trailerKey && onWatch(movie, trailerKey)}>▶ Play</button>
              <button className={styles.listBtn} onClick={() => inList ? removeFromWatchlist(movie.id) : addToWatchlist(movie)}>
                {inList ? '✓ In My List' : '+ My List'}
              </button>
            </div>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.left}>
            <div className={styles.meta}>
              <span className={styles.rating}>⭐ {detail?.vote_average?.toFixed(1)}</span>
              <span>{detail?.release_date?.slice(0, 4)}</span>
              <span>{detail?.runtime} min</span>
            </div>
            <p className={styles.overview}>{movie.overview}</p>
          </div>
          <div className={styles.right}>
            <p><span className={styles.label}>Genres: </span>{detail?.genres?.map((g: any) => g.name).join(', ')}</p>
            <p><span className={styles.label}>Status: </span>{detail?.status}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
