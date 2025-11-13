import React from 'react'
import { useNavigate } from 'react-router-dom'
function NotFound() {
    let navigate=useNavigate()
  return (
    <div>
        404 not NotFound
        <button onClick={()=>{navigate("/")}}>Back to home page</button>
    </div>
  )
}

export default NotFound