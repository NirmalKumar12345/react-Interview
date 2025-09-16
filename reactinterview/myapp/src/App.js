import React, { useState } from "react";
import { FixedSizeList as List } from "react-window";
import "./App.css";
// import { useState } from "react";
//simple counter app with increment and decrement buttons

// function App() {
//   const [count,setcount] = useState(0);
//    return (
//     <div>
//       <h2>count:{count}</h2>
//       <button onClick={()=>setcount(count+1)}>+</button>
//       <button onClick={()=>setcount(count-1)}>-</button>
//     </div>
//   );
// }

//visbilty text
// function App(){
//   const [show,setshow]=useState(false);
//   return(
//     <div>
//      <button onClick={()=>setshow(!show)} style={{cursor:"pointer"}}>{show?"hide":"show"}</button>
//      {show && <p style={{color:"green"}}>Hello i am visible</p>}
//     </div>
//   );
// }

//render list of name using array
// function App() {
//   const names = ["Nirmal", "Kumar", "Raj"];
//   return(
//      <ul>
//       {names.map((name,index)=>(<li key={index}>{name}</li>))}
//      </ul>
//   );
// }

//build a form that takes a name and displays it.
// function App() {
//   const[name,setname]=useState();
//   return(
//      <div>
//       <input
//       style={{color:"blue"}}
//       type="text"
//       value={name}
//       placeholder="Enter name"
//       onChange={(e)=>setname(e.target.value)}
//       />
//       <p>Hello, {name}</p>
//      </div>
//   );
// }

//fetch user data from an API and display names.
// function App() {
//   const[user,setuser]=useState([]);
//   useEffect(()=>{
//      fetch("https://jsonplaceholder.typicode.com/users")
//      .then((res)=>res.json())
//      .then((data)=>setuser(data))
//   },[]);
//   return(
//      <div>
//      <h2>Users</h2>
//      <ul>
//       {user.map((u)=>(<li key={u.id}>{u.name}</li>))}
//      </ul>
//      </div>
//   );
// }

//Filter a list of items by search input.
// function App() {
//   const [search, setSearch] = useState("");
//   const data = ["Apple", "Mango", "Graphes", "Banana"];
//   const filtered = data.filter((item) =>
//     item.toLowerCase().includes(search.toLowerCase())
//   );
//   return (
//     <div>
//       <input
//         type="text"
//         value={search}
//         placeholder="Search Fruit..."
//         onChange={(e) => setSearch(e.target.value)}
//       />
//       <ul>
//         {filtered.length === 0 ? (
//           <span>No Result</span>
//         ) : (
//           filtered.map((fruit, index) => <li key={index}>{fruit}</li>)
//         )}
//       </ul>
//     </div>
//   );
// }

//Create a parent component that passes data to a child.
// function Child({name}) {
//   return <h3> hello, {name} </h3>;
// }

// function App() {
//   return <Child name="Nirmal"/>;

// }

//show a message when the component mounts
// function App(){
//   useEffect(()=>{console.log("Component Mounted");
//     return ()=>{
//       console.log("Compunent unmounted");
//     };
//   },[]);
//   return <h2>check console log</h2>
// }

//Disable submit button until input has at least 3 characters.
// function App(){
//   const[name,setname]=useState("");
//   return(
// <div>
//   <input
//   type="text"
//   value={name}
//   placeholder="Enter Name"
//   onChange={(e)=>setname(e.target.value)}
//   />
//   <button disabled={name.length<3}>Submit</button>
// </div>
//   );
// }

//Build a basic todo list where you can add and remove items.
// function App(){
//   const[task,settask]=useState("");
//   const[todos,settodos]=useState([]);
//   function addtask(){
//     if(task){
//       settodos([...todos,task]);
//       settask("");
//     }
//   }
//   function removetask(index) {
//    settodos(todos.filter((_,i)=>i!==index))
//   }
//   return(
//     <div>
//       <h2>Todo list</h2>
//       <input type="text" placeholder="Enter Task" onChange={(e)=>settask(e.target.value)} value={task}/>{" "}
//       <button onClick={addtask}>Add</button>
//       <ul>{
//         todos.map((t,i)=>(<li key={i}>{t} <button onClick={()=>removetask(i)}>Remove</button></li>))}</ul>
//     </div>
//   );
// }

//Implement a list of 10,000 items but only render visible rows for performance.

// const ITEM_HEIGHT = 30;
// const VISIBLE_COUNT = 10;

// function VirtualList({ items }) {
//   const [scrollTop, setScrollTop] = useState(0);
//   const containerRef = useRef(null);

//   const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);
//   const endIndex = startIndex + VISIBLE_COUNT;
//   const visibleItems = items.slice(startIndex, endIndex);

//   return (
//     <div
//       ref={containerRef}
//       style={{ height: VISIBLE_COUNT * ITEM_HEIGHT, overflowY: "auto" }}
//       onScroll={(e) => setScrollTop(e.target.scrollTop)}
//     >
//       <div style={{ height: items.length * ITEM_HEIGHT, position: "relative" }}>
//         {visibleItems.map((item, index) => (
//           <div
//             key={startIndex + index}
//             style={{
//               position: "absolute",
//               top: (startIndex + index) * ITEM_HEIGHT,
//               height: ITEM_HEIGHT,
//               borderBottom: "1px solid #ddd",
//               boxSizing: "border-box",
//             }}
//           >
//             {item}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // Usage
// export default function App() {
//   const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);
//   return <VirtualList items={items} />;
// }

//show how you’d use react-window to render 1000 items efficiently.

// function App() {
//   const row = ({ index, style }) => <div style={style}>Row {index + 1}</div>;

//   return <List height={300} width={300} itemCount={100} itemSize={35}>{row}</List>;
// }

//Build a virtualized list that fetches more items when user scrolls to bottom.

// function App() {
//   const [items, setItems] = useState(
//     Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`)
//   );
//   const [loading, setLoading] = useState(false);
//   const loadmore = () => {
//     if (loading) return;
//     setLoading(true);
//     setTimeout(() => {
//       setItems((prev) => [
//         ...prev,
//         ...Array.from({ length: 50 }, (_, i) => `Item ${prev.length + i + 1}`),
//       ]);
//       setLoading(false);
//     }, 1000);
//   };
//   const row = ({ index, style }) => {
//     if (index === items.length - 1) {
//       loadmore();
//     }
//     return <div style={style}>{items[index]}</div>;
//   };
//   return (
//     <div>
//       <List itemCount={items.length} itemSize={35} height={300} width={300}>
//         {row}
//       </List>
//       {loading && (
//         <p style={{ textAlign: "Center" }}>Loading More 50 Items...</p>
//       )}
//     </div>
//   );
// }


// export default App;

//clsoure
// function App(){
//   let count =0;
//   function Inner(){
//     count++;
//     return count;
//   }
//   return Inner;
// }
// const counter =App();
// console.log(counter());
// console.log(counter());
// console.log(counter());

//closure debounce
// function App(fn,delay){
//   let timer;
//   return function(...args){
//     clearTimeout(timer);
//     timer=setTimeout(()=>fn.apply(this,args),delay);
//   }
// }
// const log=App(()=>console.log("Hello"),1000)
// log();
// log();

//closure using button click
// function App(){
//   const[count,setcount]=useState(0);
//   function handleclick(){
//     setcount((prev)=>prev+1);
//     setTimeout(()=>console.log("Button clicked",count),1000);
//   }
//   return(
//     <div>
//       <button onClick={handleclick}>Count: {count}</button>
//     </div>
//   )
// }

// function App(x){
//   return function(y){
//     return x*y;
//   }
// }
// const double = App(5);
// console.log("Multiply",double(2));

//hof
// function App(arr,callback){
//     for(let i=0;i<arr.length;i++){
//       callback(arr[i],i)
//     }
// }
// App([1,2,3],(val,i)=>{
//   console.log("Index",i,"value:",val)
// })

//hof using map
function App(){
  const users=[{name:"Nirmal",age:23},{name:"Kumar",age:24}];
  const name=users.map(u=>u.name);
  console.log(name);
}

export default App;