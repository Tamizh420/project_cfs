import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "./inventory.css"

const Inventory = () => {
    const [inventory, setInventory] = useState([]);
    const [invenID, setinvenID] = useState()

    useEffect(() => {
        const fetchInventory = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/inventory');
                setInventory(response.data);


            } catch (error) {
                console.error(error);
            }
        };
        fetchInventory();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/products');
                setInventory(response.data.reverse());


                console.log(response);

                // setProId(response.data._id)
            } catch (error) {
                console.error(error);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className='inventory-page'>
            <h1>Inventory</h1>
            <table className='inventory-table'>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>description</th>
                        <th>quantity</th>
                        <th>Supplier</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>


                    </tr>
                </thead>
                <tbody>
                    {inventory.map((item, index) => (

                        <>

                            {console.log(item)


                            }
                            {console.log(index)}
                            <tr key={item._id}>

                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>{item.description}</td>
                                <td>{item.quantity}</td>
                                <td>{item.supplier?.name || <></>}</td>
                                <td>{item.supplier?.email || <></>}</td>
                                <td>{item.supplier?.phone || <></>}</td>
                                <td>{item.supplier?.address || <></>}</td>

                            </tr>


                        </>

                    ))}
                    <tr>
                        <td>hello</td>
                    </tr>
                </tbody>
                <button className='close-btn'>click</button>
            </table>

        </div>
    );
};

export default Inventory;
