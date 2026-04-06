import { SelectHTMLAttributes } from "react";
import { StyledSelect } from "./styles"; // Make sure this path is correct relative to file

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  $hasError?: boolean;
}

export function Select({ $hasError, children, ...props }: SelectProps) {
  return (
    <StyledSelect $hasError={$hasError} {...props}>
      {children}
    </StyledSelect>
  );
}
