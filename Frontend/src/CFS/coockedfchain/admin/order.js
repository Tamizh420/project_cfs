import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [customer, setCustomer] = useState(localStorage.getItem("userid"))
    const [products, setProduct] = useState(localStorage.getItem("productId"))
    const [total, setTotal] = useState()
    const [status, setStatus] = useState()
    const productName = localStorage.getItem("productName")
    const productPrice = localStorage.getItem("productPrice")
    const productQuantity = localStorage.getItem('productQuantity')


    const [orderId, setOrderId] = useState('');
    const [orderStatus, setOrderStatus] = useState('');
    const [newOrder, setNewOrder] = useState(null);



    // Handle socket connection and event listeners



    const fetchOrders = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/orders', { customer, products, total, status })
                .then((res) => {
                    console.log(res);
                    setOrders(res.data)
                    console.log(res.data._id)
                    setOrderId(res.data._id)
                })
            alert("your order placed sucessfully")


            window.location.href = './orders'


        } catch (error) {
            console.error(error);
        }
    };
    console.log(customer)
    console.log(products)
    localStorage.setItem('UserOrdeId', orderId)
    return (
        <div>
            <center> <h1>Orders</h1>

                <h5>Name:{productName}</h5>
                <h5>Price:{productPrice}</h5>
                <h5>Quantity:{productQuantity}</h5></center>
            <input type="text" className='form-control' style={{ margin: "20px" }} onChange={(e) => setTotal(e.target.value)} name="" value={total} placeholder='total' />
            <input type='text' className='form-control' style={{ margin: "20px" }} onChange={(e) => setStatus(e.target.value)} value={status} placeholder='status' />
            <center> <input type='submit' className='btn btn-danger' onClick={fetchOrders}></input></center>


        </div>
    );
};

export default Orders;
