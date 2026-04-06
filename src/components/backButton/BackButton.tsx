import { useNavigate, useLocation, Link } from "react-router-dom";
import { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import styled from "styled-components";

interface BackButtonProps {
  to?: string;
  text?: string;
  children?: ReactNode;
  onClick?: () => void;
}

const BackButtonStyled = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  padding: 8px 0;
  transition: color 0.2s;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

const BackLinkStyled = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  padding: 8px 0;
  transition: color 0.2s;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

const getDefaultBackUrl = (pathname: string): string => {
  return "/dashboard";
};

export function BackButton({ to, text = "Voltar ao painel", children, onClick }: BackButtonProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (to) {
      navigate(to);
    } else {
      navigate(getDefaultBackUrl(location.pathname));
    }
  };

  return (
    <BackButtonStyled onClick={handleClick}>
      <ChevronLeft size={18} />
      {children || text}
    </BackButtonStyled>
  );
}

export function BackLink({ to, text = "Voltar ao painel" }: BackButtonProps) {
  const location = useLocation();
  const href = to || getDefaultBackUrl(location.pathname);

  return (
    <BackLinkStyled to={href}>
      <ChevronLeft size={18} />
      {text}
    </BackLinkStyled>
  );
}
