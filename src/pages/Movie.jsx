import { NavLink } from "react-router"
import ListMovie from "../components/ListMovie"

export default function App() {
  return (
    <div>
      <NavLink to="/add-movie">Add New Movie</NavLink>
      <ListMovie/>
    </div>
  )
}
