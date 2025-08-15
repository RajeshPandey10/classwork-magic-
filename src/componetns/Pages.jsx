import React, { useEffect, useState } from 'react'
import { getAllPost } from '../api/service';
import { Link } from 'react-router-dom';
import Navbar from './navbar/Navbar';
import { useMobile } from '../hooks/useMobile';

const Pages = () => {
    const[posts, setPosts] = useState([]);
    const [loading,setLoading] =useState(false)
    const [error,setError] = useState(false)
    const name = useMobile() 
    useEffect(() => {
      const fetchPosts = async()=>{
        setLoading(true)
        try {
          const response = await getAllPost() 
          console.log(response)
          setPosts(response.data)
        } catch (error) {
            setError(error)
            console.log("error when fetching",error)
        }
        finally{
           setLoading(false) 
        }

      }
      fetchPosts()
    },[])
if(error){
    return <h1>Error:</h1>
}
  return (
  <>
    
     
    {loading?(<h1 className='loader'></h1>):(
    <>
      {/* {
        posts && posts.map((post)=>(
          <>
          <h1>{post.title}</h1>
          <p>{post.body}</p>  
          <button>
        <Link to='/posts/:id'>
        view details
        </Link>

          </button>
          </>
        ))

       
      } */}
      <Navbar/>
      {name}
    </>
    )}
    
   
  </>
  )
}

export default Pages