import { useNavigate } from "react-router-dom"

export default function SingIn(){
   const navigate = useNavigate();
   function handleSubmit(){
    navigate("/dashboard")
   }
    return<>
    <h1>Signin Page</h1>
    <button onClick={handleSubmit}>Sign In</button>
    </>
}