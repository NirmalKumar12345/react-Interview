import React from "react";
class Train extends React.Component {
    constructor(){
        super();
        this.state={color:"Green",TravelType:"Local"};
    }
    render(){
        return(
        <>
        <h1>Train</h1>
        <h2>Train color is {this.state.color} and It is {this.state.TravelType}</h2>
        <button onClick={()=> this.setState(prev=>{return{...prev,color:"Blue",TravelType:"Express"}})} >Change color</button>
        </>
        )
    }
}

export default Train;