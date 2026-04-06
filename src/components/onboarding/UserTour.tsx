import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { X, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "../button/Button";

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${fadeIn} 0.2s ease-out;
`;

const TourCard = styled.div`
  background: ${(props) => props.theme.colors.card || "#fff"};
  color: ${(props) => props.theme.colors.text};
  padding: 32px;
  border-radius: 16px;
  width: 90%;
  max-width: 500px;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  animation: ${slideUp} 0.3s ease-out;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${(props) => props.theme.colors.gray};
  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

const StepIndicator = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 24px;
`;

const Dot = styled.div<{ $active?: boolean }>`
  width: ${(props) => (props.$active ? "24px" : "8px")};
  height: 8px;
  border-radius: 4px;
  background: ${(props) =>
    props.$active ? props.theme.colors.primary : props.theme.colors.border};
  transition: all 0.3s;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 12px;
  color: ${(props) => props.theme.colors.primary};
`;

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 32px;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const STEPS = [
  {
    title: "Bem-vindo à nova Psicologia Vitória! ✨",
    description:
      "Estamos muito felizes em ter você aqui. Nossa plataforma foi totalmente renovada para oferecer uma experiência mais acolhedora e profissional.",
  },
  {
    title: "Tudo em um só lugar",
    description:
      "No menu lateral, você tem acesso rápido a seus agendamentos, diário emocional, materiais de apoio e chat com a psicóloga.",
  },
  {
    title: "Modo Escuro 🌙",
    description:
      "Agora você pode alternar entre temas Claro e Escuro clicando no ícone de sol/lua no topo. Escolha o que for mais confortável para seus olhos.",
  },
  {
    title: "Estamos prontos para começar?",
    description:
      "Explore à vontade! Se tiver dúvidas, verifique a seção de materiais ou envie uma mensagem.",
  },
];

export const UserTour = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const hasSeenTour = localStorage.getItem("hasSeenTour_v2"); // Increment version if needed
    if (!hasSeenTour) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("hasSeenTour_v2", "true");
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  if (!isOpen) return null;

  return (
    <Overlay>
      <TourCard>
        <CloseButton onClick={handleClose}>
          <X size={24} />
        </CloseButton>

        <StepIndicator>
          {STEPS.map((_, index) => (
            <Dot key={index} $active={index === currentStep} />
          ))}
        </StepIndicator>

        <Title>{STEPS[currentStep].title}</Title>
        <Description>{STEPS[currentStep].description}</Description>

        <Footer>
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={currentStep === 0}
            style={{ opacity: currentStep === 0 ? 0.5 : 1 }}
          >
            <ChevronLeft size={16} /> Anterior
          </Button>
          <Button onClick={handleNext}>
            {currentStep === STEPS.length - 1 ? "Começar!" : "Próximo"}
            {currentStep !== STEPS.length - 1 && <ChevronRight size={16} />}
          </Button>
        </Footer>
      </TourCard>
    </Overlay>
  );
};
