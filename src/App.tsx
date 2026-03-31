import { useState } from 'react'
import Navbar from './components/navbar/navbar'
import Banner from './components/banner/banner'
import Row from './components/row/row'
import Footer from './components/footer/footer'
import Login from './components/login/login'
import WatchPage from './components/watch/WatchPage'
import WatchlistPage from './components/watchlist/WatchlistPage'
import MovieModal from './components/modal/MovieModal'
import { useAuth } from './context/AuthContext'
import style from './App.module.css'
import { url } from './constant'

export default function App() {
  const { user } = useAuth()
  const [watchMovie, setWatchMovie] = useState<any>(null)
  const [watchTrailer, setWatchTrailer] = useState('')
  const [showWatchlist, setShowWatchlist] = useState(false)
  const [bannerMovie, setBannerMovie] = useState<any>(null)

  if (!user) return <Login />

  if (watchMovie) return (
    <WatchPage movie={watchMovie} trailerKey={watchTrailer} onClose={() => setWatchMovie(null)} />
  )

  if (showWatchlist) return (
    <WatchlistPage
      onMovieClick={(movie) => { setShowWatchlist(false); setBannerMovie(movie) }}
      onClose={() => setShowWatchlist(false)}
    />
  )

  function handleWatch(movie: any, key: string) {
    setWatchTrailer(key)
    setWatchMovie(movie)
  }

  return (
    <div className={style.app}>
      <Navbar onWatchlistClick={() => setShowWatchlist(true)} />
      <Banner onWatch={handleWatch} />
      {bannerMovie && (
        <MovieModal
          movie={bannerMovie}
          onClose={() => setBannerMovie(null)}
          onWatch={(movie, key) => { setBannerMovie(null); handleWatch(movie, key) }}
        />
      )}
      <Row title='Trending Now'     fetchUrl={url.trending}      onWatch={handleWatch} />
      <Row title='Top Rated'        fetchUrl={url.topRated}      onWatch={handleWatch} isSmall />
      <Row title='Action Thrillers' fetchUrl={url.actionMovies}  onWatch={handleWatch} isSmall />
      <Row title='Comedy'           fetchUrl={url.comedyMovies}  onWatch={handleWatch} isSmall />
      <Row title='Horror'           fetchUrl={url.horrorMovies}  onWatch={handleWatch} isSmall />
      <Row title='Romance'          fetchUrl={url.romanceMovies} onWatch={handleWatch} isSmall />
      <Row title='Sci-Fi'           fetchUrl={url.sciFi}         onWatch={handleWatch} isSmall />
      <Row title='Thriller'         fetchUrl={url.thriller}      onWatch={handleWatch} isSmall />
      <Row title='Documentaries'    fetchUrl={url.documentaries} onWatch={handleWatch} isSmall />
      <Footer />
    </div>
  )
}
