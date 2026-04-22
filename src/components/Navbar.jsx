import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/users">Usuarios</Link> |{" "}
      <Link to="/profile">Perfil</Link>

      {user && (
        <>
          <span style={{ marginLeft: "15px" }}>
            👤 {user.name}
          </span>
          <button onClick={logout} style={{ marginLeft: "10px" }}>
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

export default Navbar;