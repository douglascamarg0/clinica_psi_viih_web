import { Link } from "react-router-dom";
import { Container, AppointmentCard } from "./styles";
import { Calendar, Video } from "lucide-react";
import { theme } from "../../../styles/theme";
import { Button } from "../../../components/button/Button";

export default function ClientAppointments() {
  const appointments = [
    {
      id: 1,
      date: "15/11/2025",
      time: "10:00",
      type: "Online",
      status: "Confirmada",
    },
    {
      id: 2,
      date: "22/11/2025",
      time: "14:00",
      type: "Presencial",
      status: "Pendente",
    },
  ];

  return (
    <Container>
      <Link to="/cliente" style={{ color: theme.colors.primary }}>
        Voltar
      </Link>
      <h1 style={{ margin: "24px 0" }}>Minhas Consultas</h1>

      {appointments.map((apt) => (
        <AppointmentCard key={apt.id}>
          <div>
            <p>
              <strong>
                {apt.date} - {apt.time}
              </strong>
            </p>
            <p>
              {apt.type} •{" "}
              <span
                style={{
                  color: apt.status === "Confirmada" ? "#2e7d32" : "#e67e22",
                }}
              >
                {apt.status}
              </span>
            </p>
          </div>
          <div>
            {apt.type === "Online" && (
              <Link to={`/videochamada/${apt.id}`}>
                <Button variant="secondary">
                  <Video size={18} /> Entrar na Sala
                </Button>
              </Link>
            )}
            {apt.status === "Pendente" && (
              <span
                style={{
                  background: "#FFF3CD",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "0.9rem",
                }}
              >
                Aguardando
              </span>
            )}
          </div>
        </AppointmentCard>
      ))}
    </Container>
  );
}
