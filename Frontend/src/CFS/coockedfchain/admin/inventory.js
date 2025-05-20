import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Inventory = () => {
    const [product, setProduct] = useState(localStorage.getItem("proid"));
    const [quantity, setQuantity] = useState()
    const [werehouse, setwerehouse] = useState()
    const [Inventory, setInventory] = useState([])


    const fetchInventory = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/inventory', { product, quantity, werehouse });
            setInventory(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h1>Adinventory</h1>
            <form onChange={fetchInventory}>
                <input className='form-control' type="text" name="" onChange={(e) => setQuantity(e.target.value)} value={quantity} placeholder='quantity' /><br />
                <input className='form-control' type="text" name="" onChange={(e) => setwerehouse(e.target.value)} value={werehouse} placeholder='werehouse' /><br />
                <center> <input className='btn btn-danger' type="submit" name="" value="submit" /></center>
            </form>


        </div>
    );
};

export default Inventory;
