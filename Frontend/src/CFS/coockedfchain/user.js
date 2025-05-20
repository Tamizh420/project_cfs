import React, { useEffect, useState } from "react";
import axios from "axios";
import './user.css'
import { useParams } from "react-router-dom";



function Signin() {
    const [useid, setudeid] = useState()

    const { id } = useParams()
    const [user, setUser] = useState()
    const [name, setname] = useState()
    const [email, setemail] = useState()
    const [role, setrole] = useState()


    /*  useEffect(() => {
          const getsubmit = () => {
              axios.post('http://localhost:5000/api/auth/register')
                  .then((res) => {
                      //  setUser(res.data)
                      setudeid(res.data._id)
                      console.log(res)
                  }).catch((err) => {
                      console.log(err)
                  })
  
          }
          getsubmit()
  
      }, [])
  */
    //  localStorage.setItem("userid", useid)

    useEffect(() => {
        const handlesubmit = () => {

            axios.get(`http://localhost:5000/api/auth/register/${id}`)
                .then((res) => {
                    setUser(res.data)
                    setname(res.data.name)
                    setemail(res.data.email)
                    setrole(res.data.role)
                    console.log(res.data)
                }).catch((err) => {
                    console.log(err)
                })

        }
        handlesubmit()
    }, [id]
    )

    useEffect(() => {
        const handleOrders = () => {
            axios.get(`http://localhost:5000/api/orders/${id}`)
        }
    })






    console.log(id);



    return (
        <>
            <div>

                <h1 className="profile-title">Profile</h1>
                <div>
                    <img src='img_avatar.png' alt="profile" className="profile-image" />
                    <h2 className="profile-name">{name}</h2>
                    <h2 className="profile-info">{email}</h2>
                    <h2 className="profile-info">{role}</h2>
                    <button className="btn btn-netflix">Edit profile</button>
                </div>

            </div>
        </>
    )
}


export default Signin;