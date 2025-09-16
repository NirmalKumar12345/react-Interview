import { useState } from "react";

function Scooter() {
  const [scooter, setScooter] = useState({
    color: "Blue",
    Brand: "Dio",
    Year: "2020",
    Model: "Activa 6G",
  });
  function UpdateScooter() {
    setScooter(prev => {
      return {...prev, color: "Black" ,Brand: "Yamaha",Year:"2019",Model:"Activa 5G"};
    })
  }
  return (
    <>
      <h2>My Scooter</h2>
      <p>Color:{scooter.color}</p>
      <p>Brand:{scooter.Brand}</p>
      <p>Year:{scooter.Year}</p>
      <p>Model:{scooter.Model}</p>
      <button onClick={UpdateScooter}>Update Scooter</button>
    </>
  );
}

export default Scooter;
