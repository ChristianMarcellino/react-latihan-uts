import { createBrowserRouter } from 'react-router'

const routes = createBrowserRouter([
    {
        path : "/",
        lazy : {
            Component : async()=> { 
                const component = await import("../pages/Movie")
                return component.default
            }
        }
    },
    {
        path : "/list-movie",
        lazy : {
            Component : async()=> { 
                const component = await import("../components/ListMovie")
                return component.default
            }
        }
    },
    {
        path : "/add-movie",
        lazy : {
            Component : async()=> { 
                const component = await import("../pages/AddNewMovie")
                return component.default
            }
        }
    },
    {
        path : "/update-movie/:id",
        lazy : {
            Component : async()=> { 
                const component = await import("../pages/UpdateMovie")
                return component.default
            }
        }
    }
])

export default routes 