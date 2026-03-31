let api_key = '48d1a644093da638c3d230b20ada2522'
let imgurl = 'https://image.tmdb.org/t/p/original'

export const url = {
  trending:      `trending/movie/week?api_key=${api_key}&language=en-US`,
  topRated:      `movie/top_rated?api_key=${api_key}&language=en-US`,
  actionMovies:  `discover/movie?api_key=${api_key}&with_genres=28`,
  comedyMovies:  `discover/movie?api_key=${api_key}&with_genres=35`,
  horrorMovies:  `discover/movie?api_key=${api_key}&with_genres=27`,
  romanceMovies: `discover/movie?api_key=${api_key}&with_genres=10749`,
  documentaries: `discover/movie?api_key=${api_key}&with_genres=99`,
  sciFi:         `discover/movie?api_key=${api_key}&with_genres=878`,
  thriller:      `discover/movie?api_key=${api_key}&with_genres=53`,
}

export { api_key, imgurl }