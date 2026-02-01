import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import GetCategoryMeals from './components/GetCategoryMeals/GetCategoryMeals'
import MealDetails from './components/MealDetails/MealDetails'
import GetAllAreas from './components/GetAllAreas/GetAllAreas'
import GetAllIngrediants from './components/GetAllIngrediants/GetAllIngrediants';
import AreaMeals from './components/AreaMeals/AreaMeals'
import IngredMeals from './components/IngredMeals/IngredMeals'

let x = createBrowserRouter([
  {path:"",element:<Layout/>,children:[
    {index:true,element:<Home></Home>},
    {path:"/category/:catName",element:<GetCategoryMeals/>},
    {path:"/areas",element:<GetAllAreas/>},
    {path:"/ingrediants",element:<GetAllIngrediants/>},
    {path:"/area/:areaName",element:<AreaMeals/>},
    {path:"/ingrediant/:ingrediantName",element:<IngredMeals/>}
    
  ]},
  {path:"/mealdetails/:id",element:<MealDetails/>}
]

)

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <RouterProvider router={x}></RouterProvider>
    </>
  )
}

export default App
