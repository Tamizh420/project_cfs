import React, { useEffect, useState } from "react";

function Profile() {

    const [input, setinput] = useState()
    const [name, setName] = useState()

    const fact = () => {
        let a = input
        let temp = 1;
        for (let i = 1; i <= a; i++) {
            temp = temp * i;

        }
        setName(temp)
    }
    useEffect(() => {
        fact()
    }
    )

    return (
        <>
            <input type="number" name="" value={input} onChange={(e) => setinput(e.target.value)} />

            <button onClick={fact} type="button"> click</button>
            <p>Factorial of {input} is {name}</p>
        </>
    )

}

export default Profile;