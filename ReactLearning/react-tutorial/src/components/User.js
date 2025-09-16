import { useParams } from "react-router-dom";

export default function User(){
   const {id}= useParams();
   return <>
   <h1>User Detail</h1>
   <p>User Id is <b>{id}</b></p>
   </>
}