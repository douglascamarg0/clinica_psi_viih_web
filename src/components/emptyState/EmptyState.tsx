import React from "react";
import styled from "styled-components";
import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 24px;
  background: ${(props) => props.theme.colors.card || "#fff"};
  border-radius: ${(props) => props.theme.radius};
  border: 1px dashed ${(props) => props.theme.colors.border};
  min-height: 300px;
  margin: 24px 0;
`;

const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.light};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  color: ${(props) => props.theme.colors.primary};
`;

const Title = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 8px;
`;

const Description = styled.p`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.gray};
  max-width: 400px;
  margin-bottom: 32px;
  line-height: 1.5;
`;

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  action,
}) => {
  return (
    <Container>
      {Icon && (
        <IconWrapper>
          <Icon size={40} />
        </IconWrapper>
      )}
      <Title>{title}</Title>
      <Description>{description}</Description>
      {action && <div>{action}</div>}
    </Container>
  );
};
