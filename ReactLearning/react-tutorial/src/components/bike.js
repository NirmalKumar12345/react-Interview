import React from "react";

class Bike extends React.Component {
  render() {
    const {bikeInfo}=this.props
    const { bikeBrand, milage } = bikeInfo;
    
    return <h2>I am {bikeBrand} Bike and my milage is {milage}</h2>;
  }
}

export default Bike;
