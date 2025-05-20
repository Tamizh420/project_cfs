import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Shipping = () => {
    const [shipping, setShipping] = useState([]);
    const [carrier, setCarrier] = useState()
    const [trackingNumber, settrackingNumber] = useState()
    const [status, setStatus] = useState()
    const order = localStorage.getItem("orderid")

    const fetchShipping = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/shipping', { order, carrier, trackingNumber, status });
            setShipping(response.data);
        } catch (error) {
            console.error(error);
        }
    }
    console.log(order);

    return (
        <div>
            <h1>Shipping</h1>
            <form onChange={fetchShipping} className='col-auto' style={{ display: "flex", gap: "10px", alignItems: "center" }} >
                <input className='form-control' type="text" onChange={(e) => setCarrier(e.target.value)} name="" value={carrier} /><br />
                <input className='form-control' type="text" onChange={(e) => settrackingNumber(e.target.value)} name="" value={trackingNumber} />
                <input className='form-control' type="text" onChange={(e) => setStatus(e.target.value)} name="" value={status} />
                <button className='btn btn-danger' type="submit">Submit</button>

            </form>
        </div>
    );
};

export default Shipping;
