import React from 'react'

const style = {
    border: '1px solid gray',
    padding: '8px',
    margin: '16px'
}
export const Movie = (props) => {
    const {movie} = props;
  return (
    <div style={style}>
                <h1>{movie.title}</h1>
                  <h2>{movie.genre}</h2>
                  <h2>{movie.year}</h2>
    </div>
  )
}
