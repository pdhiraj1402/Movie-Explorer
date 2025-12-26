import Moviecard from "./Moviecard"

function MovieList({movies}) {
  return (
        <div className="movie-list">
            {
                movies.map((movie) => (
                    <Moviecard key={movie.imdbID} movie={movie} />
                ))
            }
        </div>
  )
}

export default MovieList