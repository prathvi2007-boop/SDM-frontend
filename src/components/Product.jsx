import React from 'react'
import Card from "./Card"
import ScreenImg from "../assets/image.png"
import { useNavigate } from "react-router-dom"

export default function Product() {
  const nav = useNavigate();
  return (
    <div style={{display:"flex",gap:"50px"}}>Product
    <Card image={ScreenImg} name={"flower"} price={"45"}/>
    <Card image={ScreenImg} name={"car"} price={"35000"}/>
    <Card image={ScreenImg} name={"Icecrream"} price={"45"}/>
    <Card image={ScreenImg} name={"doll"} price={"500"}/>
    <div>
    <button onClick={()=>nav("/")}>Home</button>
    <button onClick={()=>nav("/sdm")}>About</button> 
    <button onClick={()=>nav("/state")}>State</button>
    <button onClick={()=>nav("/form")}>Form</button>
    </div>
    </div>
  )
}
