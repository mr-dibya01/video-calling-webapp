import { useState } from 'react'
// import './App.css'
import { Route ,Routes } from  "react-router-dom" 
import Home from "./pages/Home.jsx"
// import VideoCall from './componets/VideoCall'
import HeroSection from "./pages/HeroSection.jsx"
import Navbar from './componets/Navbar.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-[#060606]">

      <Navbar />
      
      <Routes>
        <Route path='/' element={ <Home /> }/>
        {/* <Route path */}
      </Routes>
      {/* <HeroSection />
      <VideoCall /> */}
    </div>
  )
}

export default App
