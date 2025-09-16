import { useState } from "react";

function MyComponents(){
    const [inputs,setInputs]=useState({phone:"+91",email:"@gmail.com"});
    function handleSubmit(e){
        e.preventDefault();
        console.log("current State",inputs)

    }
    function handleChange(e){
        const name = e.target.name;
        const value = e.target.value;
        setInputs((prev)=>{return{...prev,[name]: value}})
    }
    return(
        <form onSubmit={handleSubmit}>
            {/* <label>Enter Name:<input type="text" onChange={(e)=>{setInputs((prev)=>{return {...prev,name: e.target.value}})}}/></label><br/>
            <label>Enter Age:<input type="text" onChange={(e)=>{setInputs((prev)=>{return{...prev,age: e.target.value}})}} /></label><br/>
            <label>Enter Email:<input type="email" onChange={(e)=>{setInputs((prev)=>{return{...prev,email: e.target.value}})}} /></label><br/> */}
            <label>Enter Name:<input type="text" name="name" onChange={handleChange}/></label><br/>
            <label>Enter Age:<input type="text" name="age" onChange={handleChange} /></label><br/>
            <label>Enter Email:<input type="email" name="email" onChange={handleChange} value={inputs.email}/></label><br/>
            <label>Enter Phone Number:<input type="tel" name="phone" onChange={handleChange} value={inputs.phone} /></label><br/>
            <label>Select Country:<select name="country" onChange={handleChange}>
                <option value={""}>select</option>
                <option value="India">India</option>
                <option value="Netherland">NetherLand</option>
                <option value="Bengal">Bengal</option>
                </select></label><br/>
                <label>About Us:<textarea name="about" onChange={handleChange}/></label><br/>
            <input type="submit" value={"Submit Form"}/>
        </form>
        
    );
}

export default MyComponents;