import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './login.css'
import axios from 'axios';


const Dashboard = () => {
    const { id } = useParams()
    const handleLogout = async () => {
        localStorage.removeItem("jwtToken");
        const response = await axios.delete(`http://localhost:5000/api/auth/register/${id}`)
            .then((res) => console.log(res)
            ).catch((err) => console.log(err)
            )
        window.location.href = "/";
    }

    const userid = localStorage.getItem("userid")
    const Role = localStorage.getItem('Role')


    console.log(userid);
    console.log(Role);


    console.log(Role);


    return (
        <div >

            <header className='navbar fixed-top'>
                <h1>CookedFD</h1>

                <nav className='navigation '>





                    <Link to="/shipping">Shipping</Link>

                    <Link to='/Adinventory'>Adinventory</Link>
                    <Link to="/adproduct"> Adproduct</Link>

                    <Link to="/Adshipping">Adshipping</Link>


                    <Link to='/Adsupplier'>Adsupplier</Link>
                    <Link to={`/user/${userid}`} >Profile</Link>
                    <Link to="/suppliers">Suppliers</Link>
                    <Link to="/inventory">Inventory</Link>

                    <Link to="/products">Products</Link>
                    <Link to="/orders">Orders</Link>
                    <Link to='/feedback'>Feedback</Link>


                    <button className='btnLogin-popup' onClick={handleLogout}>logout</button>






                </nav>  </header>

 
        </div >
    );
};

/*  <Link to="/shipping">Shipping</Link>

     <Link to='/Adinventory'>Adinventory</Link>
<Link to="/adproduct"> Adproduct</Link>

                    <Link to="/Adshipping">Adshipping</Link>
<Link to="/suppliers">Suppliers</Link>
  <Link to="/inventory">Inventory</Link>
                    <Link to="/Adorder">Adorder</Link>      
                    
                    


 {
                        user && (<>
                            <Link to="/suppliers">Suppliers</Link>
                            <Link to="/inventory">Inventory</Link>
                            <Link to="/Adorder">Adorder</Link>
                            <Link to="/products">Products</Link>
                            <Link to="/orders">Orders</Link>
                            <Link to={`/user/${userid}`} >Profile</Link>




                        </>)
                    }



                      {
                        supply && (<>
                            <Link to="/shipping">Shipping</Link>

                            <Link to='/Adinventory'>Adinventory</Link>
                            <Link to="/adproduct"> Adproduct</Link>

                            <Link to="/Adshipping">Adshipping</Link>
                            <Link to="/suppliers">Suppliers</Link>
                            <Link to="/inventory">Inventory</Link>
                            <Link to="/Adorder">Adorder</Link>
                            <Link to={`/user/${userid}`} >Profile</Link>


                        </>)
                    }

*/
export default Dashboard;
