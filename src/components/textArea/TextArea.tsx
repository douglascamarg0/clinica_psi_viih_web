import { StyledTextarea } from "./styles";
import { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  $hasError?: boolean;
}
export const Textarea = ({ $hasError, ...props }: TextareaProps) => {
  return <StyledTextarea $hasError={$hasError} {...props} />;
};
