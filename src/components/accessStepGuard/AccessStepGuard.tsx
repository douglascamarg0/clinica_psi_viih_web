import { useAuth } from "../../context/authContext/AuthContext";
import { AccessStepModal } from "../accessStepModal/AccessStepModal";
import { JSX } from "react/jsx-runtime";

interface AccessStepGuardProps {
  children: JSX.Element;
}

export const AccessStepGuard = ({ children }: AccessStepGuardProps) => {
  const { user, isAccessStepVerified } = useAuth();

  const requiresAccessStep = user?.role === "client" || user?.role === "psychologist" || user?.role === "admin";

  if (!requiresAccessStep) {
    return children;
  }

  if (isAccessStepVerified) {
    return children;
  }

  return (
    <>
      <AccessStepModal />
      {null}
    </>
  );
};
