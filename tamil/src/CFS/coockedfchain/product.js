import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './product.css'

const Products = () => {
    const [products, setProducts] = useState([]);


    const [Food, setFood] = useState()
    const [state, setState] = useState([])
    const [combine, setCombine] = useState([])


    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/products');
                setProducts(response.data.reverse());
                setCombine(response.data)

                console.log(response);

                // setProId(response.data._id)
            } catch (error) {
                console.error(error);
            }
        };
        fetchProducts();
    }, []);
    //localStorage.setItem("proid", proId)
    //const foods = products.reverse()
    //console.log(foods);
    // setFood(products.reverse())
    console.log(Food);
    const handleProductId = (product) => {
        console.log(product._id);
        let productId = product._id
        let productName = product.name
        let productPrice = product.price
        let productQuantity = product.quantity
        localStorage.setItem("productId", productId)
        localStorage.setItem("productName", productName)
        localStorage.setItem("productPrice", productPrice)
        localStorage.setItem("productQuantity", productQuantity)

        if (productId) {
            window.location.href = '/adorder'
        }

    }


    useEffect(() => {
        const getImage = async (image) => {
            const response = await axios.get(`http://api.unsplash.com/search/photos?client_id=q8v_Vn7l4CWpuZdCMAqmU7z8Nfh_X8b_pJcHCHxMYpA&page=1&query=curry`)
                .then((res) => {
                    setState(res.data.results[0].urls)
                    console.log(res.data)
                }
                ).catch((err) => console.log(err)
                )


        }
        getImage()
    }, []
    )

    /*


    const getImage = async (image) => {

        const response = await axios.get(`http://api.unsplash.com/search/photos?client_id=q8v_Vn7l4CWpuZdCMAqmU7z8Nfh_X8b_pJcHCHxMYpA&page=1&query=${image}`)
            .then((res) => {
                setState(res.data.results[0].urls)
                console.log(res.data)
            }
            ).catch((err) => console.log(err)
            )
        console.log(image);
        setFood(image)


    }*/


    console.log([localStorage.getItem('image')]);



    return (
        <div className=''>
            <h1>Products</h1>


            <div className='product-grid'>

                {
                    products.map((item) => (

                        <>{console.log(item)
                        }
                            {localStorage.setItem("image", item.name)}
                            <div>


                                <div onClick={() => handleProductId(item)} className='product-card'>
                                    <img src={state.small} className='product-image'></img>

                                    <label> Name:{item.name}</label> <br />
                                    <label >Des:{item.description}</label>  <br />
                                    <label > price:{item.price}rs</label> <br />
                                    <label >quantity:{item.quantity}kg</label>

                                </div>
                            </div>




                        </>
                    ))
                }

            </div>

        </div>
    );
};

export default Products;