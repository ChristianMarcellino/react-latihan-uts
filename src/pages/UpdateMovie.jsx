import { useEffect, useState } from "react"
import http from "../api/api"
import { useNavigate, useParams } from "react-router"

export default function UpdateMovie() {
    const navigation = useNavigate()
    const param = useParams()
    const[isLoading, setIsLoading] = useState(false)

    const [form, setForm] = useState({
        title : '',
        director : "",
        release_year : ""
    })
    const handleFormChange = async(e)=>{
        const {name, value} = e.target
        setForm({
            ...form,
            [name] : value
        })
    }

    const fetchMovie = async()=>{
        try{
            setIsLoading(true)
            const response = await http.get(`/movies/${param.id}`)
            setForm(response.data.data)
            setIsLoading(false)
            
        }catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        fetchMovie()
    }, [param.id])

    

    const handleFormSubmit = async(e)=>{
        e.preventDefault()
        try{
            setIsLoading(true)
            const response = await http.put(`/movies/${param.id}`, form)
            console.log(response)
            if(response.status === 200){
                navigation("/", {
                    replace:true
                })
            }
            setIsLoading(false)
        }catch(error){
            console.log(error);
            
        }
    }

    return (
    <div>
        <h1>Update a Movie</h1>
        <form onSubmit={handleFormSubmit}>
            <div>
                <label htmlFor="title"></label>
                <input onChange={handleFormChange} value={form.title} type="text" name="title" placeholder="Title" />
            </div>
            <div>
                <label htmlFor="director"></label>
                <input onChange={handleFormChange} value={form.director} type="text" name="director" placeholder="Director" />
            </div>
            <div>
                <label htmlFor="release_year"></label>
                <input onChange={handleFormChange} value={form.release_year} type="number" name="release_year" placeholder="Release Year" />
            </div>
            <button disabled={isLoading} type="submit">Submit</button>
        </form>
    </div>
  )
}
