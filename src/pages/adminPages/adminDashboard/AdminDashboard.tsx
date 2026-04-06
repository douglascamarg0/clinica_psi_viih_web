import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Grid, DashboardCard } from "./styles";
import {
  Users,
  Calendar,
  ClipboardList,
  CheckSquare,
  ShieldAlert,
  Link as LinkIcon,
  MessageCircle,
  DollarSign,
  Database,
} from "lucide-react";
import { useTheme } from "styled-components";
import { Button } from "../../../components/button/Button";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import usersService from "../../../services/users/users.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";

export default function AdminDashboard() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [patientsCount, setPatientsCount] = useState<number | null>(null);
  const [psychologistsCount, setPsychologistsCount] = useState<number | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [consultationsRes, patientsRes, psychologistsRes] =
        await Promise.all([
          consultationsService.findAll(),
          usersService.findByRole("pacient"),
          usersService.findByRole("psicologa"),
        ]);

      if (consultationsRes.status && consultationsRes.data) {
        setConsultations(consultationsRes.data);
      }

      if (patientsRes.status && patientsRes.data) {
        setPatientsCount(patientsRes.data.length);
      }

      if (psychologistsRes.status && psychologistsRes.data) {
        setPsychologistsCount(psychologistsRes.data.length);
      }
    } catch (error) {
      console.error("Erro ao carregar dados do dashboard admin:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Count today's consultations
  const todayConsultationsCount = consultations.filter((c) => {
    const date = new Date(c.scheduledAt);
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }).length;

  // Count finalized consultations
  const finalizedConsultationsCount = consultations.filter(
    (c) => c.status === "Finalizado",
  ).length;

  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          margin: "40px 0",
          color: theme.colors.text,
        }}
      >
        Painel Administrativo
      </h1>

      <Grid>
        <DashboardCard>
          <Users size={32} color={theme.colors.primary} />
          <h3>Pacientes</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>{patientsCount ?? 0} cadastrados</p>
          )}
          <Link to="/admin/usuarios?filter=pacient">
            <Button fullWidth>Ver Lista</Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <ShieldAlert size={32} color={theme.colors.accent} />
          <h3>Psicólogas</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>{psychologistsCount ?? 0} cadastradas</p>
          )}
          <Link to="/admin/usuarios?filter=psicologa">
            <Button fullWidth variant="accent">
              Ver Lista
            </Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <LinkIcon size={32} color={theme.colors.accent} />
          <h3>Vínculos</h3>
          <p>Associar pacientes a psicólogas</p>
          <Link to="/admin/vincular-pacientes">
            <Button fullWidth variant="accent">
              Vincular
            </Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <ClipboardList size={32} color={theme.colors.primary} />
          <h3>Consultas</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>{consultations.length} total</p>
          )}
          <Link to="/admin/consultas">
            <Button fullWidth>Ver Todas</Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <Calendar size={32} color={theme.colors.secondary} />
          <h3>Consultas do Dia (Geral)</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>{todayConsultationsCount} agendadas</p>
          )}
          <Button
            fullWidth
            variant="secondary"
            onClick={() =>
              navigate("/admin/consultas", { state: { filter: "today" } })
            }
          >
            Ver Lista
          </Button>
        </DashboardCard>

        <DashboardCard>
          <CheckSquare size={32} color={theme.colors.secondary} />
          <h3>Consultas Finalizadas</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>{finalizedConsultationsCount} concluídas</p>
          )}
          <Button
            fullWidth
            variant="secondary"
            onClick={() =>
              navigate("/admin/consultas", { state: { filter: "finalized" } })
            }
          >
            Ver Lista
          </Button>
        </DashboardCard>

        <DashboardCard>
          <MessageCircle size={32} color={theme.colors.accent} />
          <h3>Fórum</h3>
          <p>Gerenciar</p>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <Link to="/admin/forum/temas">
              <Button fullWidth variant="accent">
                Temas
              </Button>
            </Link>
            <Link to="/admin/forum/perguntas">
              <Button fullWidth variant="secondary">
                Perguntas
              </Button>
            </Link>
          </div>
        </DashboardCard>

        <DashboardCard>
          <DollarSign size={32} color={theme.colors.secondary} />
          <h3>Financeiro</h3>
          <p>Relatórios e Receita</p>
          <Link to="/admin/financeiro">
            <Button fullWidth variant="secondary">
              Acessar Painel
            </Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              marginBottom: "16px",
            }}
          >
            <Database size={32} color={theme.colors.primary} />
          </div>
          <h3>Sistema</h3>
          <p>Backups e Logs</p>
          <Link to="/admin/sistema">
            <Button fullWidth variant="primary">
              Gerenciar
            </Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <ClipboardList size={32} color={theme.colors.primary} />
          <h3>Avaliações</h3>
          <p>Gerenciar avaliações</p>
          <Link to="/admin/avaliacoes">
            <Button fullWidth>
              Acessar
            </Button>
          </Link>
        </DashboardCard>
      </Grid>
    </div>
  );
}
