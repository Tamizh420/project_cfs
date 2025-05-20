import React, { useContext, useEffect } from "react";
import { Themecontext } from "./context";

function Hook() {

    const Name = useContext(Themecontext

    )

    useEffect(() => {
        console.log("useEffect Hook");
    })
    return (
        <>
            <h1>React Hook useEffect</h1>
            <h1>My Name is {Name}</h1>
        </>
    )
}

export default Hook