import React from 'react'
import { useNavigate } from "react-router-dom"

export default function Home() {
  const nav = useNavigate();
  return (
    <div>This is my code
      <button onClick={()=>nav("/sdm")}>About</button>
      <button onClick={()=>nav("/ujire")}>Product</button>
      <button onClick={()=>nav("/state")}>State</button>
      <button onClick={()=>nav("/form")}>Form</button>
    </div>
  )
}
