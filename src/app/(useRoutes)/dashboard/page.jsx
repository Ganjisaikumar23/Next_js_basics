'use client'

import { useRouter } from "next/navigation"

const page = () => {
  const routes=useRouter()
  return (
    
     <div align='center' style={{backgroundColor:'blue',height:'80px',color:'white'}}>
      <h1>welcome to dashboard</h1>
      <button onClick={()=>{routes.back()}}>GO Back</button>
     </div>
  )
}

export default page