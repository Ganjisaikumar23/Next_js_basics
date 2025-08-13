'use client'
import { useRouter } from "next/navigation"
import { useState } from "react"


const page = () => {
  const [user,setUser]=useState(true)
  const routes=useRouter()


  const navigate =()=>{
    if(user){
      routes.push('/dashboard')
    }else{
      routes.push('/login')
    }

  }
  return (
    <div align='center'>
      <h1>welcome to next js 14</h1>
      <button onClick={navigate}>Login</button>
    </div>
  )
}

export default page