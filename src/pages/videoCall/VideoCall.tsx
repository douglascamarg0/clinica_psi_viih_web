import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import { LoadingSpinner } from "../../components/loading/LoadingSpinner";
import { Container } from "./styles";
import { useAuth } from "../../context/authContext/AuthContext";
import consultationsService, {
  Consultation,
} from "../../services/consultations/consultations.service";
import { WaitingRoom } from "./components/WaitingRoom";
import { JitsiRoom } from "./components/JitsiRoom";
import { showAlert } from "../../utils/sweetAlert";
import { BackButton } from "../../components/backButton";

type CallStep = "waiting" | "joined";

export default function VideoCall() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [step, setStep] = useState<CallStep>("waiting");
  const [loading, setLoading] = useState(true);
  const [consultation, setConsultation] = useState<Consultation | null>(null);
  const [roomName, setRoomName] = useState<string>("");

  const loadConsultationData = useCallback(async () => {
    try {
      if (!id) return;
      setLoading(true);

      const result = await consultationsService.findOne(+id);
      if (result.status && result.data) {
        setConsultation(result.data);

        // Define room name based on ID (or use a secret hash)
        setRoomName(`FateCoins_Consultation_${id}`);
      } else {
        showAlert.error("Erro", "Consulta não encontrada.");
        navigate("/");
      }
    } catch (error) {
      console.error("Error loading consultation:", error);
      showAlert.error("Erro", "Falha ao carregar detalhes da consulta.");
      navigate("/");
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    if (id) {
      loadConsultationData();
    }
  }, [id, loadConsultationData]);

  const handleJoinCall = () => {
    setStep("joined");
  };

  const handleLeaveCall = () => {
    const targetRole = user?.role === "psychologist" ? "psicologa" : "cliente";
    if (consultation) {
      navigate(`/${targetRole}/consultas`);
    } else {
      navigate(`/${targetRole}`);
    }
  };

  if (loading) return <LoadingSpinner fullPage />;

  if (!consultation || !user)
    return <Container>Erro ao processar dados da chamada.</Container>;

  // If joined, show full screen Jitsi
  if (step === "joined") {
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 9999,
          background: "black",
        }}
      >
        <JitsiRoom
          roomName={roomName}
          userName={user.name}
          onLeft={handleLeaveCall}
        />
      </div>
    );
  }

  // Waiting Room defaults
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <div
        style={{
          padding: "16px 24px",
          background: "white",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <BackButton to={user.role === "psychologist" ? "/psicologa/consultas" : "/cliente/consultas"} />
      </div>

      <div style={{ flex: 1 }}>
        <WaitingRoom onJoin={handleJoinCall} userName={user.name} />
      </div>
    </div>
  );
}
