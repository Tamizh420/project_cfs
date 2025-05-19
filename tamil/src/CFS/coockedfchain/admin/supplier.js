import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Suppliers = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [name, setName] = useState()
    const [email, setEmail] = useState()
    const [phone, setphone] = useState()
    const [address, setaddress] = useState()
    const product = localStorage.getItem("proid")
    const [supp, setsupp] = useState()



    const fetchSuppliers = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/suppliers', { name, email, phone, address, product });
            setSuppliers(response.data);
            setsupp(response.data._id)
            console.log(response);
            console.log(response.data._id);
            alert("Thank you for your Information")
            window.location.href = '/adproduct'

        } catch (error) {
            console.error(error);
        }
    };

    console.log(product);

    localStorage.setItem("suppid", supp)

    return (
        <div>
            <h1>Supplier</h1>

            <input type="text" className='form-control' value={name} onChange={(e) => setName(e.target.value)} placeholder='name' /><br />
            <input type="email" className='form-control' name="" onChange={(e) => setEmail(e.target.value)} value={email} placeholder='email' /><br />
            <input type="number" className='form-control' onChange={(e) => setphone(e.target.value)} name="" value={phone} placeholder='phone' /><br />
            <input type="text" className='form-control' name="" onChange={(e) => setaddress(e.target.value)} value={address} placeholder='address' /><br />
            <input type="submit" className='btn btn-danger' value="submit" onClick={fetchSuppliers} />

        </div>
    );
};

export default Suppliers;