import { useState } from "react"
import http from "../api/api"
import { useNavigate } from "react-router"

export default function AddNewMovie() {
    const navigate =useNavigate()
    const [form, setForm] = useState({
        title : '',
        director : "",
        release_year : ""
    })

    const[isLoading, setIsLoading] = useState(false)

    const handleFormChange = (e)=>{
        const {value, name} = e.target

        setForm({
            ...form,
            [name] : value
        })
    } 

    const handleFormSubmit = async (e) =>{
        e.preventDefault()
        try{
            setIsLoading(true)
            const response = await http.post("/movies", form)
            if(response.status === 201){
                navigate("/",{
                    replace : true
                })
            }
        }catch(error){
            setIsLoading(false)
            console.log(error)
        }finally{
            setIsLoading(false)
        }
    }
  return (
    <div>
        <h1>Add New Movie</h1>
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
