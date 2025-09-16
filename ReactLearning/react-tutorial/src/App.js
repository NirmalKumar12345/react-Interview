import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import List from "./components/List";
import Scooter from "./components/Scooter";
import User from "./components/User";
import NewBook from "./components/NewBook";
import OldBook from "./components/OldBook";
import SingIn from "./components/SingIn";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ul>
          <li>
            <Link to={"/"}>Home </Link>
          </li>
          <li>
            <Link to={"/scooter"}>Scooter</Link>
          </li>
          <li>
            <Link to={"/user/1"}>User 1</Link>
          </li>
          <li>
            <Link to={"/user/2"}>User 2</Link>
          </li>
          <li>
            <Link to={"/books/old_book"}>Old Book</Link>
          </li>
          <li>
            <Link to={"/books/new_book"}>New Book</Link>
          </li>
           <li>
            <Link to={"/signin"}>SignIn</Link>
          </li>
        </ul>
        <Routes>
          <Route path="/" element={<List />} />
          <Route path="/scooter" element={<Scooter />} />
          <Route path="/user/:id" element={<User />} />
          <Route path="/books">
            <Route path="old_book" element={<OldBook />} />
            <Route path="new_book" element={<NewBook />} />
          </Route>
          <Route path="/signin" element={<SingIn/>}/>
           <Route path="/dashboard" element={<Dashboard/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
