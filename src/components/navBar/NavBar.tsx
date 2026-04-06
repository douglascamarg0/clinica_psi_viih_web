import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/authContext/AuthContext";
import { Button } from "../button/Button";
import {
  Nav,
  NavLink,
  BrandContainer,
  Logo,
  DropdownContainer,
  DropdownMenu,
  DropdownItem,
  DesktopOnly,
  MobileOnly,
  GreetingText,
  ActionsContainer,
} from "./styles";
import {
  User,
  LogOut,
  Settings,
  ChevronDown,
  LayoutDashboard,
  UserPen,
  Menu,
} from "lucide-react";
import logoImg from "../../assets/image/logo.png";
import { ThemeToggle } from "./ThemeToggle";
import NotificationBell from "../notifications/NotificationBell";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHomeOrForum = location.pathname === "/" || location.pathname === "/forum";

  // Fecha o dropdown ao clicar fora dele
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    navigate("/");
  };

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <Nav>
      <Link to="/" style={{ textDecoration: "none" }}>
        <BrandContainer>
          <Logo src={logoImg} alt="Logo" />
          <NavLink>Clinica Psicologica Vitória Santos</NavLink>
        </BrandContainer>
      </Link>
      <ActionsContainer>
        <ThemeToggle />
        {user && <NotificationBell />}
        {user ? (
          <>
            <GreetingText>Olá, {user.name.split(" ")[0]}</GreetingText>

            {isHomeOrForum ? (
              <Button
                variant="outline"
                onClick={() => {
                  navigate("/dashboard");
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 12px",
                }}
              >
                <DesktopOnly>
                  Painel
                </DesktopOnly>
                <MobileOnly>
                  <Menu size={24} />
                </MobileOnly>
              </Button>
            ) : (
              <DropdownContainer ref={dropdownRef}>
                <Button
                  variant="outline"
                  onClick={toggleDropdown}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "8px 12px",
                  }}
                >
                  <DesktopOnly>
                    Opções
                    <ChevronDown size={16} />
                  </DesktopOnly>
                  <MobileOnly>
                    <Menu size={24} />
                  </MobileOnly>
                </Button>

                <DropdownMenu $isOpen={isDropdownOpen}>
                  <DropdownItem
                    onClick={() => {
                      navigate("/perfil");
                      setIsDropdownOpen(false);
                    }}
                  >
                    <User size={16} />
                    Ver meu perfil
                  </DropdownItem>

                  <DropdownItem
                    onClick={() => {
                      navigate("/perfil/editar");
                      setIsDropdownOpen(false);
                    }}
                  >
                    <UserPen size={16} />
                    Editar meu perfil
                  </DropdownItem>

                  {(user.role === "psychologist" || user.role === "client") && (
                    <DropdownItem
                      onClick={() => {
                        const path =
                          user.role === "psychologist"
                            ? "/psicologa/configuracoes"
                            : "/paciente/configuracoes";
                        navigate(path);
                        setIsDropdownOpen(false);
                      }}
                    >
                      <Settings size={16} />
                      Configurações
                    </DropdownItem>
                  )}

                  {user.role === "admin" && (
                    <DropdownItem
                      onClick={() => {
                        navigate("/dashboard");
                        setIsDropdownOpen(false);
                      }}
                    >
                      <LayoutDashboard size={16} />
                      Painel Admin
                    </DropdownItem>
                  )}

                  <DropdownItem className="logout" onClick={handleLogout}>
                    <LogOut size={16} />
                    Logout
                  </DropdownItem>
                </DropdownMenu>
              </DropdownContainer>
            )}
          </>
        ) : (
          <Link to="/login">
            <Button variant="outline">Login</Button>
          </Link>
        )}
      </ActionsContainer>
    </Nav>
  );
}
