import { useEffect, useState } from 'react'
import styles from './row.module.css'
import axios from '../../axios'
import { api_key } from '../../constant'
import MovieModal from '../modal/MovieModal'

interface RowProps {
  title: string
  fetchUrl?: string
  isSmall?: boolean
  onWatch: (movie: any, trailerKey: string) => void
}

export default function Row({ title, fetchUrl = `discover/movie?api_key=${api_key}`, isSmall, onWatch }: RowProps) {
  const [movies, setMovies] = useState([])
  const [selectedMovie, setSelectedMovie] = useState<any>(null)

  useEffect(() => {
    axios.get(fetchUrl).then((res) => {
      setMovies(res.data.results)
    }).catch((er) => {
      console.log(er)
    })
  }, [])

  return (
    <div className={styles.row}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.posters}>
        {movies.map((movie: any) => (
          <img
            key={movie.id}
            onClick={() => setSelectedMovie(movie)}
            className={`${styles.poster} ${isSmall ? styles.smallPoster : ''}`}
            src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
            alt={movie.title}
          />
        ))}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onWatch={(movie, key) => { setSelectedMovie(null); onWatch(movie, key) }}
        />
      )}
    </div>
  )
}
