
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Shipping = () => {
    const [shipping, setShipping] = useState([]);
    const [shipID, setShipID] = useState()

    useEffect(() => {
        const fetchShipping = async () => {
            try {
                const response = await axios.post('http://localhost:5000/api/shipping');
                setShipping(response.data);
                setShipID(response.data._id)
            } catch (error) {
                console.error(error);
            }
        };
        fetchShipping();
    }, []);
    localStorage.setItem("shipid", shipID)
    return (
        <div>
            <h1>Shipping</h1>
            {shipID}
        </div>
    );
};

export default Shipping;  
