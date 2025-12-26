import { useState, useEffect, useRef } from "react"   
import MovieList from "../Components/MovieList"

function Home() {

    const [movies, setMovies] = useState([]);
    const inputRef = useRef();
    const [loading, setLoading] = useState(false);


    async function fetchData(query) {
        setLoading(true);
        const response = await fetch(`http://www.omdbapi.com/?s=${query}&apikey=ad78d649`)
        const data = await response.json()
        setMovies(data.Search || []);
        setLoading(false)
    }

    useEffect( () => {        
        fetchData("avengers");
    }, [])

    const searchMovies = (e) => {
        e.preventDefault();
        fetchData(inputRef.current.value);
    }

    return (
        <div className="home">
            <form>
                <input className="searchInput" placeholder="Search for a movie..." ref={inputRef}/>
                <button type="submit" onClick={searchMovies}>Search 🔎</button>
            </form>
            {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
        </div>	
    )
}

export default Home