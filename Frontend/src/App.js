import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signin from './CFS/signin';
import Login from './CFS/login';
import Dashboard from './CFS/cfs';
import Suppliers from './CFS/coockedfchain/supplier';
import Products from './CFS/coockedfchain/product';
import Orders from './CFS/coockedfchain/order';
import Inventory from './CFS/coockedfchain/inventory';
import Shipping from './CFS/coockedfchain/shipping';
import Adinventory from "./CFS/coockedfchain/admin/inventory"
import Adsupplier from './CFS/coockedfchain/admin//supplier'
import Adshipping from './CFS/coockedfchain/admin/shipping'
import Adproduct from './CFS/coockedfchain/admin/product'
import Adorder from './CFS/coockedfchain/admin/order'
import User from './CFS/coockedfchain/user'
import Feedback from './CFS/coockedfchain/feedback'
import Hooks from './hooks/useEffect'
import { Themecontext } from './hooks/context';
const App = () => {

    /* 
    <BrowserRouter>

            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/suppliers" element={<Suppliers />} />
                <Route path="/products" element={<Products />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/shipping" element={<Shipping />} />
            </Routes>
        </BrowserRouter>




 {/*   <BrowserRouter>


                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/signin" element={<Signin />} />
                    <Route path='/user/:id' element={<User />} />
                    <Route path="/cfs" element={<Dashboard />} />
                    <Route path="/suppliers" element={<Suppliers />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/inventory" element={<Inventory />} />
                    <Route path="/shipping" element={<Shipping />} />
                    <Route path='/adshipping' element={<Adshipping />} />
                    <Route path='/adproduct' element={<Adproduct />} />
                    <Route path='/adorder' element={<Adorder />} />
                    <Route path='/adinventory' element={<Adinventory />} />
                    <Route path='/adsupplier' element={<Adsupplier />} ></Route>
                    <Route path="/feedback" element={<Feedback />} />

                </Routes>
            </BrowserRouter> */  /*   <BrowserRouter>


<Routes>
<Route path="/" element={<Login />} /><Route path="/signin" element={<Signin />} />
<Route path='/user/:id' element={<User />} />
<Route path="/cfs" element={<Dashboard />} />
<Route path="/suppliers" element={<Suppliers />} />
<Route path="/products" element={<Products />} />
<Route path="/orders" element={<Orders />} />
<Route path="/inventory" element={<Inventory />} />
<Route path="/shipping" element={<Shipping />} />
<Route path='/adshipping' element={<Adshipping />} />
<Route path='/adproduct' element={<Adproduct />} />
<Route path='/adorder' element={<Adorder />} />
<Route path='/adinventory' element={<Adinventory />} />
<Route path='/adsupplier' element={<Adsupplier />} ></Route>
<Route path="/feedback" element={<Feedback />} />

</Routes>
</BrowserRouter> */






    return (
        <>
            <BrowserRouter>


                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/signin" element={<Signin />} />
                    <Route path='/user/:id' element={<User />} />
                    <Route path="/cfs" element={<Dashboard />} />
                    <Route path="/suppliers" element={<Suppliers />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/inventory" element={<Inventory />} />
                    <Route path="/shipping" element={<Shipping />} />
                    <Route path='/adshipping' element={<Adshipping />} />
                    <Route path='/adproduct' element={<Adproduct />} />
                    <Route path='/adorder' element={<Adorder />} />
                    <Route path='/adinventory' element={<Adinventory />} />
                    <Route path='/adsupplier' element={<Adsupplier />} ></Route>
                    <Route path="/feedback" element={<Feedback />} />

                </Routes>
            </BrowserRouter>

        </>
    );
};

export default App;






