import React from "react";

function Apple(props){
    // const {price,color} =props;
    const {AppleInfo}=props;
    const {price,color}=AppleInfo;
    return(
        <h1>I am Apple My price is {price} and i my color is {color}</h1>
    )
}

export default Apple;