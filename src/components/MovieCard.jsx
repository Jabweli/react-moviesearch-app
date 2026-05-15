import React from 'react'

export default function MovieCard({movie}) {
  return (
    <div className="movie-card">
      <img src={movie.Poster}/>

      <div className='movie-info'>
        <p>{movie.Title}</p>
        <p>{movie.Year}</p>
      </div>
    </div>
  )
}
