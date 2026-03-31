# Netflix Clone

A full-featured Netflix clone built with React, TypeScript, and TMDB API.

## Features

- **Authentication**: Login system with AuthContext
- **Real Movie Data**: Fetches data from The Movie Database (TMDB) API
- **Netflix Content**: Includes Netflix Original movies and TV shows
- **Trailers**: Watch YouTube trailers in modal
- **Responsive Design**: Netflix-style UI with hover effects
- **Multiple Categories**: Trending, Netflix Originals, TV Shows, Top Rated, Action Movies

## Setup

1. **Get TMDB API Key**:
   - Go to https://www.themoviedb.org/settings/api
   - Create a free account and request an API key
   - Copy your API key

2. **Update API Configuration**:
   - Open `src/config/api.ts`
   - Replace `'YOUR_TMDB_API_KEY_HERE'` with your actual TMDB API key

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Run the App**:
   ```bash
   npm run dev
   ```

5. **Login**:
   - Use demo credentials: `demo@netflix.com` / `password`

## Important Notes

- **Netflix API**: Netflix does NOT provide a public API. This app uses TMDB (The Movie Database) which provides data for thousands of movies and TV shows, including Netflix originals.
- **Content**: All movie data, posters, and trailers come from TMDB's database
- **Trailers**: YouTube trailers are embedded when available
- **Legal**: This is for educational purposes only

## Tech Stack

- React 18
- TypeScript
- TMDB API
- Font Awesome Icons
- CSS Modules
- AuthContext for state management

## API Endpoints Used

- Trending movies
- Top rated movies
- Netflix Originals (via watch providers)
- TV Shows on Netflix
- Movie/TV trailers
- Movie details

Enjoy your Netflix clone! 🎬