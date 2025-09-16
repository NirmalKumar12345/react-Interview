import Apple from "./Apple";
import Bike from "./bike";
const brand = "Ford";
const text = `I am a ${brand} car`;
//   const price="100$"
// const AppleInfo = { price: "45$", color: "Red" };
const AppleInfo = {};
const isDoorOpen = true;
const bikeInfo = { bikeBrand: "Ktm", milage: "75" };
const numberList =[1,2,3,4,4,5,6,5];
const bikeList = [
  { bikeBrand: "Yamaha", milage: "50" },
  { bikeBrand: "Hero Honda", milage: "53" },
  { bikeBrand: "Pulsar", milage: "58" },
];
const showAppleinfo =
  AppleInfo.price !== undefined && AppleInfo.color !== undefined;
function Car() {
  return (
    <>
      <h1>{text}</h1>
      {/* <Apple price={price} color={'Red'}/> */}
      {/*Conditional Rendering*/}
      {showAppleinfo && <Apple AppleInfo={AppleInfo} />}
      <Bike bikeInfo={bikeInfo} />
      {isDoorOpen ? <h1>Door Open</h1> : <h1>Door closed</h1>}
      <ul>
        {bikeList.map((bikeInfo) => (
          <li key={bikeInfo.bikeBrand}>
            <Bike bikeInfo={bikeInfo} />
          </li>
        ))}
      </ul>
      <ul>
        {numberList.map((i,index)=><p key={index}>{i}</p>)}
      </ul>
    </>
  );
}

export default Car;
