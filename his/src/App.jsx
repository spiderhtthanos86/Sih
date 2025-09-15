import { useState } from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Mainpage from './Mainpage'
import Videos from './pages/Videos'
import News from './pages/News'
import Quiz from './pages/Quiz'
import Login from './pages/Login'

import Userlayout from './common/Userlayout'
import Profile from './pages/Profile'
import Geminichat from "./pages/Geminichat"
 
export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <BrowserRouter>
  <Routes>
  <Route path="/" element={<Userlayout/>}>  
  <Route index element={<Mainpage/>}/>
   
    <Route path="/videos" element={<Videos/>}/> 
    <Route path="/news&updates" element={<News/>}/> 
    <Route path="/testyourknowledge" element={<Quiz/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/profile" element={<Profile/>} />
    <Route path="/chatbot" element={<Geminichat/>} />
   

    </Route>

    
    

  
    
  </Routes>
  </BrowserRouter>
 
  
   </>
  )
}







