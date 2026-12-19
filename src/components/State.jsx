import React from 'react'
import { useState,useEffect } from 'react'

export default function State() {
   //const[ state, setState ]= useState(initialvalue)
   const [text,setText]=useState("MERN") 
   const[num,setNum]=useState(0)
   const[isdark,setIsDark]=useState(false)
   const addnum =()=>{
    setNum(num+1)
   }
   const subnum =()=>{
    setNum(num-1)
   }

   // useEffect(function,[dependency array])

   useEffect(()=>{
      console.log("hello this is useEffect")
   },[num,isdark])
  return (
    <div style={{backgroundColor: isdark ? "black" : "white"}}> 
       <p>{text}</p>
       <button onClick={()=>setText("React")}>change text</button>
       <br />
       <button onClick={addnum}>+</button>
        <p>{num}</p>
        <button onClick={subnum}>-</button>
        <button onClick={()=>setIsDark(!isdark)}>toggle</button>
    </div>
  )
}
