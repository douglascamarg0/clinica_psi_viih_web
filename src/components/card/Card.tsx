import { StyledCard } from "./styles";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Card = ({ children, className, style }: CardProps) => {
  return (
    <StyledCard className={className} style={style}>
      {children}
    </StyledCard>
  );
};
