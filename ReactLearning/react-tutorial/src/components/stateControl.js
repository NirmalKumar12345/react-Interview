import { useState } from "react";

function StateControl() {
    const [color,setColor]=useState("Blue");
    return(
    <>
    <h1>
        My fav color is {color}
    </h1>
    <button onClick={()=>setColor("red")} >Change Color</button>
    </>
    );
}

export default StateControl;