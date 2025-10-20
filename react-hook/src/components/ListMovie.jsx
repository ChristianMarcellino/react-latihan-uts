import { useCallback, useState } from "react"
import http from "../api/api";
import { useEffect } from "react";

export default function ListMovie() {
    const [isLoading, setIsLoading] = useState(false);

    const [movies, setMovies] = useState([])

    const fetchMovies = useCallback(async()=>{
        try{
            setIsLoading(true)
            const response = await http.get("/movies")
            setMovies(response.data.data)
        }catch(error){
            setIsLoading(false)
        }finally{
            setIsLoading(false)
        }
    }, [])
    // Rendering = useCallback

    useEffect(()=>{
        fetchMovies()
    },[fetchMovies])

    if(isLoading){
        return <div>Loading ...</div>
    }

    return (
    <div>
        <h1>List Movies</h1>
        <table border={1}>
            <thead>
                <tr>
                    <th>No</th>
                    <th>Judul</th>
                    <th>Director</th>
                    <th>Release Year</th>
                </tr>
            </thead>
            <tbody>
                {movies.map((movie, index)=>(
                    <tr key={movie.id}>
                        <td>{index + 1}</td>
                        <td>{movie.title}</td>
                        <td>{movie.director}</td>
                        <td>{movie.release_year}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}
