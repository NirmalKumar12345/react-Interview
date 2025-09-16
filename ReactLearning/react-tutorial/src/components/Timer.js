import { useEffect, useState } from "react";

function Timer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    // countCheck();
    setTimeout(()=>{
     setCount(prev=> {return prev+1})
    },1000)
  });
  function countCheck() {
    if (count > 10) {
      setCount(1);
    }
  }

  function addCount(){
    setCount(prev=>{return prev+1})
  }
  return (
    <>
      <h1>Timer</h1>
      <p>Count Increase {count} times</p>
      <button onClick={addCount}>Increase Count</button>
    </>
  );
}

export default  Timer;