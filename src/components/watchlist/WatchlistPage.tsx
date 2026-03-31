import { useWatchlist } from '../../context/WatchlistContext'
import { imgurl } from '../../constant'
import styles from './watchlist.module.css'

export default function WatchlistPage({ onMovieClick, onClose }: { onMovieClick: (movie: any) => void, onClose: () => void }) {
  const { watchlist, removeFromWatchlist } = useWatchlist()

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onClose}>← Back</button>
        <h1 className={styles.heading}>My List</h1>
      </div>

      {watchlist.length === 0
        ? <p className={styles.empty}>Your list is empty. Add movies by clicking + My List.</p>
        : (
          <div className={styles.grid}>
            {watchlist.map((movie: any) => (
              <div key={movie.id} className={styles.card}>
                <img
                  src={`${imgurl}${movie.poster_path}`}
                  alt={movie.title}
                  className={styles.poster}
                  onClick={() => onMovieClick(movie)}
                />
                <div className={styles.info}>
                  <p className={styles.title}>{movie.title}</p>
                  <button className={styles.removeBtn} onClick={() => removeFromWatchlist(movie.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )
      }
    </div>
  )
}
