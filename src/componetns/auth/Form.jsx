import React from 'react'
import { Link } from 'react-router-dom'

const Form = ({type}) => {

    if(type=="register"){
        const handelsubmit = ()=>{}
    }
  return (

 <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
  <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Create an Account</h2>
  <form>
   {type =='register' &&
   (
     <div className="mb-4">
      <label className="block text-gray-700">Full Name</label>
      <input type="text" placeholder="Your name" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required />
    </div>
   )}
    <div className="mb-4">
      <label className="block text-gray-700">Email Address</label>
      <input type="email" placeholder="you@example.com" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required />
    </div>
    <div className="mb-4">
      <label className="block text-gray-700">Password</label>
      <input type="password" placeholder="********" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required />
    </div>
  {
    type=="register" && (
    <div className="mb-6">
      <label className="block text-gray-700">Confirm Password</label>
      <input type="password" placeholder="********" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" required />
    </div>
    )
  }
    <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md transition duration-300 ">
     {type}
    </button>
  </form>
  {type=='register' ?
  
  (<p className="text-sm text-center text-gray-600 mt-4">
    Already have an account? <Link to='/login' className="text-blue-500 hover:underline">Login</Link>
  </p>):(<p className="text-sm text-center text-gray-600 mt-4">
    do not have an account? <Link to="/register" className="text-blue-500 hover:underline">Sign up</Link>
  </p>)}
  
</div>

  )
}

export default Form