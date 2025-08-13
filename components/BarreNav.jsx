import Link from 'next/link'
import React from 'react'
import '../components/BarreNav.css'
const BarreNav = () => {
  return (
    <div>
      <nav className="navbar">

        <Link href={"/"}>
        <img src="https://cdn-icons-png.flaticon.com/128/4365/4365934.png"></img>
        </Link>
       <Link href={"/"}>Home</Link>
       <Link href={"/about"}>A propos</Link>
       <Link href={"/skills"}>Skills</Link>
       <Link href={"/projects"}>Projets</Link>
       <Link href={"/contact"}>Contact</Link>
       
      </nav>
    </div>
  )
}

export default BarreNav
