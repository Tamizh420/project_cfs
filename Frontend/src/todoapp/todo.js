
import React, { useState } from "react";

export function Todo(props) {
    const [user, setuser] = useState([])
    const [input, setInput] = useState("")

    const change = (e) => {
        setuser(e.target.value)

    }
    const click = () => {
        
    }
    return (<>
        <input type="" onChange={change} value={input} /> <input type="submit" name="" onClick={click} value="click" />
        {user}
    </>)
}