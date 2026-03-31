import YouTube from 'react-youtube'
import styles from './watch.module.css'

export default function WatchPage({ movie, trailerKey, onClose }: { movie: any, trailerKey: string, onClose: () => void }) {
  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={onClose}>← Back</button>
        <span className={styles.movieTitle}>{movie.title}</span>
      </div>
      <YouTube
        videoId={trailerKey}
        opts={{ width: '100%', height: '100%', playerVars: { autoplay: 1 } }}
        className={styles.player}
      />
    </div>
  )
}
