import { useEffect, useRef, useState } from "react";
import "./App.css";
import {
  Button,
  EditableText,
  InputGroup,
  OverlayToaster,
} from "@blueprintjs/core";
function App() {
  const [users, setUser] = useState([]);
  const [newName, SetName] = useState("");
  const [newEmail, setEmail] = useState("");
  const [newWebsite, setWebsite] = useState("");
  const toasterRef = useRef(null);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((resp) => resp.json())
      .then((data) => setUser(data));
  }, []);
  function adduser() {
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if (name && email && website) {
      fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        body: JSON.stringify({ name, email, website }),
        headers: { "Content-Type": "application/json; charset=UTF-8" },
      })
        .then((resp) => resp.json())
        .then((data) => setUser([...users, data]));
      toasterRef.current.show({
        message: "User Added Successfully",
        intent: "success",
        timeout: 2000,
      });
      SetName("");
      setEmail("");
      setWebsite("");
    }
  }

  function onChangeHandler(id, key, value) {
    setUser((users) => {
      return users.map((user) => {
        return user.id === id ? { ...user, [key]: value } : user;
      });
    });
  }

  function updateUser(id) {
    const user = users.find((user) => user.id === id);
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(user),
      headers: { "Content-Type": "application/json; charset=UTF-8" },
    })
      .then((resp) => resp.json())
      .then((data) => {
        toasterRef.current.show({
          message: "User Updated Successfully",
          intent: "success",
          timeout: 2000,
        });
      });
  }

  function userDelete(id){
     fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    })
      .then((resp) => resp.json())
      .then((data) => {
        setUser((users)=>
        {
          return users.filter((user)=> user.id!==id)
        }
        )
        toasterRef.current.show({
          message: "User Deleted Successfully",
          intent: "success",
          timeout: 2000,
        });
      });
  }
  return (
    <div className="App">
      <OverlayToaster ref={toasterRef} />
      <table className="bp4-html-table modifier">
        <thead>
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
          <th>website</th>
          <th>Action</th>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr>
              <td>
                <EditableText value={user.id} />
              </td>
              <td>
                <EditableText
                  onChange={(value) => onChangeHandler(user.id, "name", value)}
                  value={user.name}
                />
              </td>
              <td>
                <EditableText
                  onChange={(value) => onChangeHandler(user.id, "email", value)}
                  value={user.email}
                />
              </td>
              <td>
                <EditableText
                  onChange={(value) =>
                    onChangeHandler(user.id, "website", value)
                  }
                  value={user.website}
                />
              </td>
              <td style={{ display: "flex", gap: "10px" }}>
                <Button intent="primary" onClick={() => updateUser(user.id)}>
                  Update
                </Button>
                <Button intent="danger" onClick={()=>userDelete(user.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td>
              <InputGroup
                value={newName}
                placeholder="Enter Name"
                onChange={(e) => SetName(e.target.value)}
              />
            </td>
            <td>
              <InputGroup
                value={newEmail}
                placeholder="Enter Email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </td>
            <td>
              <InputGroup
                value={newWebsite}
                placeholder="Enter Website"
                onChange={(e) => setWebsite(e.target.value)}
              />
            </td>
            <td>
              <Button intent="success" onClick={adduser}>
                Add user
              </Button>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default App;
