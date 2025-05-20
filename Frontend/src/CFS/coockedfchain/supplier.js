import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Suppliers = (props) => {
    const [suppliers, setSuppliers] = useState([]);
    const [value, setvalue] = useState([])

    const [notoken, setnotoken] = useState()
    const token = localStorage.getItem("jwtToken");

    useEffect(() => {

        //console.log(setnotoken(token));


        const fetchSuppliers = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/suppliers');
                setSuppliers(response.data);
                setvalue(response.data)
                console.log(response);
                console.log(response.data._id)
            } catch (error) {
                console.error(error);
            }
        };
        fetchSuppliers();

    }, []);


    localStorage.setItem("supid", value)


    return (
        <div>
            <h1>Suppliers</h1>

            <ul>
                {suppliers.map((item) => (
                    <>
                        <li>{item}</li>
                    </>
                ))}


            </ul>


            {notoken} <br />
            {props.name}
            {value}
        </div>
    );
};

export default Suppliers;