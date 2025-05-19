import React, { useEffect, useState } from "react";
import axios from "axios";
import './login.css'


function Signin() {
    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [role, setrole] = useState("")








    const handlesubmit = () => {
        axios.post('http://localhost:5000/api/auth/register', { name, email, password, role })
            .then((res) => {
                console.log(res)
                window.location.href = "/"
            }).catch((err) => {
                console.log(err)
            })

    }
    const loginPage = () => {
        window.location.href = "/"
    }

    return (
        <>



            <div >

                <div className="register">
                    <h1>Register</h1>

                    <div className="col-auto">
                        <label> </label><input className="form-control" placeholder="Name" onChange={(e) => setname(e.target.value)} name="" value={name} /><br />
                        <label> </label><input className="form-control" onChange={(e) => setemail(e.target.value)} name="" value={email} placeholder="Email" /><br />
                        <label> </label><input className="form-control" onChange={(e) => setpassword(e.target.value)} name="" value={password} placeholder="Password" /><br />

                        <label ><select className="form-control" onChange={(e) => setrole(e.target.value)}>
                            <option>select your role</option>
                            <option value="admin">Admin</option>
                            <option value="user">User</option>
                            <option value="supplier">Supplier</option>
                        </select></label>
                        <button className="btn btn-danger" style={{ margin: '20px' }} type="submit" onClick={handlesubmit}>Signin</button>
                        <button className='btn btn-danger' style={{ margin: "20px" }} type="button" onClick={loginPage}>login</button>

                    </div>

                </div>
            </div>

        </>
    )
}


export default Signin;