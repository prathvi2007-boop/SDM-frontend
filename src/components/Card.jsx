import React from 'react'
import axios from 'axios'

export default function Card({image, name, price, pid}) {
    const stl={backgroundColor:"lightpink",color:"red",height:"250px",width:"250px",border:"2px solid red"}
    const handleDelete=async(idd)=>{
      try {
        const del=await axios.delete(`http://localhost:5000/api/del/${idd}`)
        console.log(del)
      } catch (error) {
        console.log(error)
      }
    }
    return (
    <div style={stl}>
      <img src={image} alt="" style={{height:"150px",width:"150px"}} />
      <h3>{name}</h3>
      <h6>{price}</h6>
      <button onClick={()=>handleDelete(pid)}>delete</button>
    </div>
  )
}
