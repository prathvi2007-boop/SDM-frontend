import React from "react";
import Card from "./components/Card"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./components/Home" 
import About from "./components/About"
import Product from "./components/Product";
import State from "./components/State"
import Form from "./components/Form"

export default function App(){
 return(
  <>
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/sdm" element={<About/>} />
        <Route path="/ujire" element={<Product/>}/>
        <Route path="/state" element={<State/>}/>
        <Route path="/form" element={<Form/>}/>
        
      </Routes>
   </BrowserRouter>
  </>  
 )
}

