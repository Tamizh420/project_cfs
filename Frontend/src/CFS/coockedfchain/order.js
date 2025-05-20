import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [orderID, setOrderID] = useState(localStorage.getItem('UserOrdeId'))
    const [userOrder, setUserOrder] = useState()
    const [userOrderDetails, setUserOrderDetails] = useState([])
    const [userEmail, setUserEmail] = useState()
    const [orderName, setOrderName] = useState()
    const [orderPrice, setOderPrice] = useState()
    const [orderQuantity, setQuantity] = useState()




    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/orders');
                setOrders(response.data);

            } catch (error) {
                console.error(error);
            }
        };
        fetchOrders();
    }, []);

    console.log(orderID);



    useEffect(() => {
        const fetchUserOrders = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/orders/${orderID}`);
                setUserOrder(response.data.customer.name);
                setUserEmail(response.data.customer.email);
                setUserOrderDetails(response.data.products)
                setOrderName(response.data.products[0].name);
                setOderPrice(response.data.products[0].price);
                setQuantity(response.data.products[0].quantity);

                console.log(response.data.customer);

            } catch (error) {
                console.error(error);
            }
        };
        fetchUserOrders();
    }, []);



    return (
        <div>
            <h1>Orders</h1>
            {userOrder && (<ul>
                <b>Your Order</b>
                <li>Name:{userOrder}</li>
                <li>Email:{userEmail}</li>
                <li>Food:{orderName}</li>
                <li>Price:{orderPrice}</li>
                <li>Quantity:{orderQuantity}</li>


            </ul>)}
            {orders.map((item) => (
                <>

                    {console.log(item)

                    }



                </>

            ))}
        </div>
    );
};

export default Orders;
