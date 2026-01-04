import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/authContext/AuthContext";
import { Button } from "../button/Button";
import { Nav, NavLink } from "./styles";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Nav>
      <Link to="/">
        <NavLink>Vitória Santos</NavLink>
      </Link>
      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        {user ? (
          <>
            <span style={{ fontSize: "0.95rem" }}>
              Olá, {user.name.split(" ")[0]}
            </span>
            <Button
              onClick={() => {
                logout();
                navigate("/");
              }}
              variant="outline"
            >
              Sair
            </Button>
          </>
        ) : (
          <Link to="/login">
            <Button variant="outline">Login</Button>
          </Link>
        )}
      </div>
    </Nav>
  );
}
