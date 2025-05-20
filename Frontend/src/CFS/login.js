import React, { useState } from 'react';
import axios from 'axios';
import './login.css'
import Suppliers from './coockedfchain/supplier';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [token, setToken] = useState('');
    const [error, setError] = useState('');
    const [useid, setuseid] = useState("")
    const [Role, setRole] = useState('')


    const handleLogin = async () => {
        if (email === "" && password == "") {
            setError({ message: "Enter the username and password" })
            console.log("enter the username")

        } else {
            try {
                const response = await axios.post('http://localhost:5000/api/auth/login', { email, password })
                    .then((res) => {
                        setToken(res.data.token);
                        console.log(res);
                        setuseid(res.data.Id)
                        setRole(res.data.Role)

                    })


                //localStorage.setItem("jwtToken", token)
                console.log(token);


                // window.location.href = '/cfs'

                console.log(response);

            } catch (error) {
                setError({ message: "Enter a valid username and password" })
                console.error(error);

            }
        };
    }
    localStorage.setItem("jwtToken", token)
    localStorage.setItem("userid", useid)
    localStorage.setItem('Role', Role)
    console.log(Role)
    if (token) {
        window.location.href = '/cfs'

    }
    

    const signinPage = () => {
        window.location.href = '/signin'
    }
    return (



        <div className='container'>
            <h1>Login</h1>


            <div className='col-auto'>


                <input
                    style={{ margin: "20px " }}
                    className='form-control'
                    type="text"
                    value={email}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
                    required
                />
                <input
                    style={{ margin: "20px " }}
                    className='form-control'
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                />


                <center>
                    <button className='btn btn-danger' style={{ margin: "10px 10px", width: "100px" }} onClick={handleLogin}>Login</button>
                    <button className='btn btn-danger' style={{ margin: "10px 10px", width: "100px" }} onClick={signinPage}>Signin</button>
                </center>
            </div>




            {error && <p style={{ color: 'red' }}>{error.message}</p>}
            {token}
            {useid}


        </div>

    );
};

export default Login;
