import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"    

function MovieDetail() {

    const [movieDetail, setMovieDetail] = useState({});
    const {id} = useParams()
    async function fetchData(id) {
      const response = await  fetch(`http://www.omdbapi.com/?i=${id}&apikey=ad78d649`);
      const data = await response.json();
      setMovieDetail(data);
    }

    useEffect(() => {
        fetchData(id);
    }, [])

    return (
        <>
            <div className="movie-detail">
                <h2>{movieDetail.Title}</h2>
                <img alt={movieDetail.Title} src={movieDetail.Poster} />
                <p><strong>Genre:</strong> {movieDetail.Genre}</p>
                <p><strong>Released:</strong> {movieDetail.Released}</p>
                <p><strong>Plot:</strong> {movieDetail.Plot}</p>
            </div>
        </>
    )
}

export default MovieDetail