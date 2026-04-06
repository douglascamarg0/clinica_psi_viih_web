import { useState, useEffect } from "react";
import styled, { useTheme } from "styled-components";
import { 
  User, Mail, Phone, MapPin, Calendar, Clock, 
  FileText, MessageSquare, Activity, Edit 
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import usersService from "../../../../services/users/users.service";
import consultationsService from "../../../../services/consultations/consultations.service";
import recommendationsService from "../../../../services/recommendations/recommendations.service";
import { User as UserType } from "../../../../services/auth/auth.service";
import { LoadingSpinner } from "../../../../components/loading/LoadingSpinner";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 16px;
  padding: 24px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const CardTitle = styled.h3`
  margin: 0 0 20px 0;
  color: ${(props) => props.theme.colors.text};
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const InfoIcon = styled.div`
  color: ${(props) => props.theme.colors.primary};
  display: flex;
  align-items: center;
`;

const InfoContent = styled.div`
  flex: 1;
`;

const InfoLabel = styled.span`
  display: block;
  font-size: 0.8rem;
  color: ${(props) => props.theme.colors.gray};
  margin-bottom: 2px;
`;

const InfoValue = styled.span`
  font-size: 0.95rem;
  color: ${(props) => props.theme.colors.text};
  font-weight: 500;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: ${(props) => props.theme.colors.input};
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const StatValue = styled.span`
  font-size: 2rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.primary};
`;

const StatLabel = styled.span`
  font-size: 0.85rem;
  color: ${(props) => props.theme.colors.gray};
  margin-top: 4px;
`;

const ChartContainer = styled.div`
  width: 100%;
  height: 300px;
  margin-top: 16px;
`;

const SectionTitle = styled.h4`
  margin: 0 0 16px 0;
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
`;

interface PatientData extends UserType {
  totalConsultations: number;
  monthlyConsultations: { month: string; count: number }[];
  totalFeedbacks: number;
  cel?: string;
  tel?: string;
  whatsapp?: string;
  cep?: string;
  endereco?: string;
  numResidencia?: string;
  cidade?: string;
  estado?: string;
  birthDate?: string;
  occupation?: string;
  maritalStatus?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
}

interface DadosPessoaisTabProps {
  patientId: number;
}

export const DadosPessoaisTab: React.FC<DadosPessoaisTabProps> = ({ patientId }) => {
  const theme = useTheme();
  const [patient, setPatient] = useState<PatientData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPatientData();
  }, [patientId]);

  const loadPatientData = async () => {
    try {
      setLoading(true);
      
      const [userRes, consultationsRes, feedbacksRes] = await Promise.all([
        usersService.findOne(patientId),
        consultationsService.findByPatient(patientId),
        recommendationsService.findByPatient(patientId)
      ]);

      const consultations = consultationsRes.data || [];
      const feedbacks = feedbacksRes.data || [];

      const monthlyData = processMonthlyConsultations(consultations);

      setPatient({
        ...(userRes.data as UserType),
        totalConsultations: consultations.length,
        monthlyConsultations: monthlyData,
        totalFeedbacks: feedbacks.length
      });
    } catch (error) {
      console.error("Error loading patient data", error);
    } finally {
      setLoading(false);
    }
  };

  const processMonthlyConsultations = (consultations: any[]) => {
    const months: { [key: string]: number } = {};
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = date.toLocaleDateString("pt-BR", { month: "short", year: "2-digit" });
      months[key] = 0;
    }

    consultations.forEach((c: any) => {
      if (c.status === "Finalizado") {
        const date = new Date(c.scheduledAt);
        const key = date.toLocaleDateString("pt-BR", { month: "short", year: "2-digit" });
        if (months[key] !== undefined) {
          months[key]++;
        }
      }
    });

    return Object.entries(months).map(([month, count]) => ({ month, count }));
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!patient) {
    return <div>Paciente não encontrado</div>;
  }

  const chartData = patient.monthlyConsultations.map((item, index) => ({
    name: item.month,
    consultas: item.count,
    fill: index === patient.monthlyConsultations.length - 1 
      ? theme.colors.primary 
      : theme.colors.primary + "80"
  }));

  return (
    <Container>
      <StatsGrid>
        <StatCard>
          <Calendar size={32} color={theme.colors.primary} />
          <StatValue>{patient.totalConsultations}</StatValue>
          <StatLabel>Total de Consultas</StatLabel>
        </StatCard>
        
        <StatCard>
          <Activity size={32} color={theme.colors.secondary} />
          <StatValue>
            {patient.monthlyConsultations.reduce((acc, curr) => acc + curr.count, 0)}
          </StatValue>
          <StatLabel>Consultas (6 meses)</StatLabel>
        </StatCard>
        
        <StatCard>
          <MessageSquare size={32} color={theme.colors.accent} />
          <StatValue>{patient.totalFeedbacks}</StatValue>
          <StatLabel>Total de Feedbacks</StatLabel>
        </StatCard>
      </StatsGrid>

      <Grid>
        <Card>
          <CardTitle>
            <User size={20} /> Dados Pessoais
          </CardTitle>
          
          <InfoRow>
            <InfoIcon><User size={18} /></InfoIcon>
            <InfoContent>
              <InfoLabel>Nome Completo</InfoLabel>
              <InfoValue>{patient.name}</InfoValue>
            </InfoContent>
          </InfoRow>

          <InfoRow>
            <InfoIcon><Mail size={18} /></InfoIcon>
            <InfoContent>
              <InfoLabel>E-mail</InfoLabel>
              <InfoValue>{patient.email}</InfoValue>
            </InfoContent>
          </InfoRow>

          <InfoRow>
            <InfoIcon><Phone size={18} /></InfoIcon>
            <InfoContent>
              <InfoLabel>Telefone</InfoLabel>
              <InfoValue>{patient.cel || patient.tel || "Não informado"}</InfoValue>
            </InfoContent>
          </InfoRow>

          <InfoRow>
            <InfoIcon><MapPin size={18} /></InfoIcon>
            <InfoContent>
              <InfoLabel>Endereço</InfoLabel>
              <InfoValue>
                {patient.endereco 
                  ? `${patient.endereco}, ${patient.numResidencia}` 
                  : "Não informado"}
              </InfoValue>
            </InfoContent>
          </InfoRow>

          <InfoRow>
            <InfoIcon><Calendar size={18} /></InfoIcon>
            <InfoContent>
              <InfoLabel>Data de Nascimento</InfoLabel>
              <InfoValue>
                {patient.birthDate 
                  ? new Date(patient.birthDate).toLocaleDateString("pt-BR")
                  : "Não informado"}
              </InfoValue>
            </InfoContent>
          </InfoRow>

          <InfoRow>
            <InfoIcon><Clock size={18} /></InfoIcon>
            <InfoContent>
              <InfoLabel>Paciente desde</InfoLabel>
              <InfoValue>
                {patient.createdAt 
                  ? new Date(patient.createdAt).toLocaleDateString("pt-BR")
                  : "Não informado"}
              </InfoValue>
            </InfoContent>
          </InfoRow>
        </Card>

        <Card>
          <CardTitle>
            <Activity size={20} /> Consultas por Mês
          </CardTitle>
          
          <SectionTitle>Últimos 6 meses</SectionTitle>
          
          <ChartContainer>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis 
                  dataKey="name" 
                  stroke={theme.colors.gray}
                  fontSize={12}
                />
                <YAxis 
                  stroke={theme.colors.gray}
                  fontSize={12}
                  allowDecimals={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme.colors.card,
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: 8,
                    color: theme.colors.text
                  }}
                  formatter={(value) => [`${value || 0} consultas`, "Total"]}
                />
                <Bar dataKey="consultas" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </Card>
      </Grid>
    </Container>
  );
};
