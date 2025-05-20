import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState()
    const [description, setDescription] = useState();
    const [quantity, setQuantity] = useState()
    const [price, setPrice] = useState()
    const supplier = localStorage.getItem("suppid")



    const fetchProducts = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/products', { name, description, price, quantity, supplier });
            setProducts(response.data);
            alert("Your Food supplied successfully")
            window.location.href = './cfs'
        } catch (error) {
            console.error(error);
        }
    };
    console.log(supplier);


    return (
        <div>
            <h1>Products</h1>
            <form className='row g-3'>
                <div className='col-auto'>


                    <input type="text" className='form-control' value={name} onChange={(e) => setName(e.target.value)} placeholder='Food name' /><br />
                    <input type="text" className='form-control' value={description} onChange={(e) => setDescription(e.target.value)} placeholder='description' /><br />
                    <input type="number" className='form-control' onChange={(e) => setQuantity(e.target.value)} name="" value={quantity} placeholder='quantity' /><br />
                    <input type="number" className='form-control' value={price} onChange={(e) => setPrice(e.target.value)} placeholder='price' /><br />
                    <button type="submit" className='btn btn-danger' onClick={fetchProducts}>Submit</button>
                </div>
            </form>

        </div>
    );
};

export default Products;