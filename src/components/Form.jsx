import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {

    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const [products, setProducts] = useState([])

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)
            console.log(res)
            alert("data added")
            fetchData()
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/ret")
            setProducts(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const containerStyle = {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif"
    }

    const formStyle = {
        maxWidth: "450px",
        margin: "0 auto 50px",
        padding: "30px",
        backgroundColor: "white",
        borderRadius: "15px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.12)"
    }

    const inputStyle = {
        width: "100%",
        padding: "12px",
        margin: "10px 0 20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        boxSizing: "border-box",
        outline: "none",
        fontSize: "15px"
    }

    const buttonStyle = {
        width: "100%",
        padding: "13px",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "white",
        border: "none",
        borderRadius: "8px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer"
    }

    return (
        <div style={containerStyle}>

            <div style={formStyle}>

                <h2 style={{
                    textAlign: "center",
                    color: "#333",
                    marginBottom: "25px"
                }}>
                    Add New Product
                </h2>

                <label style={{ fontWeight: "bold" }}>Name:</label>
                <input
                    style={inputStyle}
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handleChange}
                    value={data.pname}
                />

                <label style={{ fontWeight: "bold" }}>Image:</label>
                <input
                    style={inputStyle}
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handleChange}
                    value={data.pimage}
                />

                <label style={{ fontWeight: "bold" }}>Price:</label>
                <input
                    style={inputStyle}
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handleChange}
                    value={data.pprice}
                />

                <button
                    style={buttonStyle}
                    onClick={handleSubmit}
                >
                    + Add Product
                </button>

            </div>

            <h2 style={{
                textAlign: "center",
                color: "#333",
                marginBottom: "30px"
            }}>
                Our Products
            </h2>

            <div style={{
                display: "flex",
                gap: "25px",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "stretch"
            }}>

                {products.map((prod, idx) => (
                    <Card
                        key={prod._id}
                        image={prod.pimage}
                        name={prod.pname}
                        price={prod.pprice}
                        pid={prod._id}
                    />
                ))}

            </div>

        </div>
    )
}


