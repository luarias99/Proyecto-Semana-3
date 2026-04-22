import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username.trim() === "") return;

    login(username);
    navigate("/dashboard");
  };

  return (
  <div className="login-container">
    <div className="login-card">
      <h2 className="login-title">Login</h2>

      <input
        className="login-input"
        type="text"
        placeholder="Ingresa tu nombre"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button className="login-button" onClick={handleLogin}>
        Ingresar
      </button>
    </div>
  </div>
);

};

export default Login;