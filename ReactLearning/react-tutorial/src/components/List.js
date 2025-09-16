import { useState } from "react";

function List(){
    const [list,setList]=useState([]);
    const [count,setCount]=useState(1);

    function AddItem(){
        const itemList="Item" + count;
        setList(prev=> {return [...prev,itemList]} );
        setCount(prev=> {return prev+1});
    } 

    return(
        <>
        <h1>List</h1>
        <button onClick={AddItem}>Add Item</button>
        <ul>
            {list.map((el,index)=><li key={index}>{el}</li>)}
        </ul>
        </>
    );
}

export default List;