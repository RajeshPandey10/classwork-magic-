import React from 'react'
import { navList } from './navList'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <>
    {
        navList.map((item,index)=>(
            <div key={index}>
            <li className='text-red flex items-center justify-center'>
             <Link to = {item.path}>
            {item.label}
             </Link>
            </li>
            </div>
        ))
    }
    </>
  )
}

export default Navbar