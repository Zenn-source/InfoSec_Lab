import React, { useState } from "react";
import "../Styles/Login.css"; // optional: your CSS file
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event) => {
    event.preventDefault(); // prevent page reload

    const configuration = {
      url: "http://localhost:5000/login",
      method: "post",
      data: {
        username,
        password,
      },
    };

    axios(configuration)
      .then((result) => {
        if (result.data.success) {
          navigate("/DashBoard"); // redirect to home or dashboard
        } else {
          alert("Incorrect credentials");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div>
      <form onSubmit={handleLogin}>
        <div className="container">
          <label htmlFor="uname"><b>Username</b></label>
          <input
            type="text"
            id="uname"
            name="uname"
            placeholder="Enter username"
            value={username}
            required  
            onChangeCapture={(event) => setUsername(event.target.value)}
          />

          <label htmlFor="psw"><b>Password</b></label>
          <input
            type="password"
            id="psw"
            name="psw"
            placeholder="Enter password"
            value={password}
            required
            onChangeCapture={(event) => setPassword(event.target.value)}
          />

          <button type="submit" onClick={(event) => handleLogin (event)}>Login</button>

        </div>
      </form>
    </div>
  );
}

export default Login;
