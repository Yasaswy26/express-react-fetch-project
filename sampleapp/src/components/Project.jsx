import { useEffect, useState } from "react";
import axios from "axios";
import "./Project.css";

function Project() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:5000/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (
    <div className="container">

      <h1> Users List</h1>

      <div className="usersContainer">

        {users.map((user) => (
          <div className="card" key={user.id}>
            <h2>{user.name}</h2>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Project;