import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    await axios.post("http://localhost:9090/api/auth/register", {
      username,
      password,
    });
    alert("Registered Successfully");
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Staff Registration</h2>
        <input 
          className="auth-input" 
          placeholder="Username" 
          onChange={e => setUsername(e.target.value)} 
        />
        <input 
          type="password" 
          className="auth-input" 
          placeholder="Password" 
          onChange={e => setPassword(e.target.value)} 
        />
        <button className="auth-button" onClick={register}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;
