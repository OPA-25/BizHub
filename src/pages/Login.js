// Admin (Username: admin, password: admin123)
// Owner (Username: owner, password: owner123)
// Staff (Username: staff, password: staff1)



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    const res = await axios.post("http://localhost:9090/api/auth/login", {
      username,
      password,
    });

    if (res.data === "ADMIN") {
      localStorage.setItem("role", "ADMIN");
      navigate("/dashboard");
    } else if (res.data === "OWNER" || res.data === "STAFF") {
      localStorage.setItem("role", res.data);
      navigate("/home");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>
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
        <button className="auth-button" onClick={login}>
          Login
        </button>
        <p className="auth-link" onClick={() => navigate("/register")}>
          Register as Staff
        </p>
      </div>
    </div>
  );
}

export default Login;
