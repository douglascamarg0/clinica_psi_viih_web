import React from "react";
import { SpinnerWrapper, Spinner } from "./styles";

interface LoadingSpinnerProps {
  size?: string;
  color?: string;
  fullPage?: boolean;
  overlay?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size,
  color,
  fullPage = false,
  overlay = false,
}) => {
  return (
    <SpinnerWrapper $fullPage={fullPage} $overlay={overlay}>
      <Spinner size={size} color={color} />
    </SpinnerWrapper>
  );
};
