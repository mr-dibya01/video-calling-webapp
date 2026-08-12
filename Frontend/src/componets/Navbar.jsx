import React from 'react'
import { Link } from "react-router-dom"
import { assets } from "../assets/frontend_assets/assets.js"

function Navbar() {
  return (
    <nav className="flex justify-between text-white  py-4 px-4 sticky top-0 z-50 border-b  backdrop-blur border-e-red-400">
      <Link to="/" className="flex gap-2 items-center">
        <img src={assets.Logo} className="size-14" />
        <h2 className="text-2xl font-bold">Connectly</h2>
      </Link>
      <div className="flex gap-6 items-center text-white text-lg">
        <Link to="">Join as guest</Link>
        <Link to="/auth">Register</Link>
        <Link to="/auth">Login</Link>
      </div>
    </nav >
  )
}

export default Navbar
