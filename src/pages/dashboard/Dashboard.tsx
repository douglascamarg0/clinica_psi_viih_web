import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled, { useTheme } from "styled-components";
import {
  Users,
  MessageCircle,
  Calendar,
  ClipboardList,
  CheckSquare,
  ShieldAlert,
  Link as LinkIcon,
  DollarSign,
  Database,
  FileText,
  BookOpen,
  ClipboardCheck,
  Shield,
  Settings,
} from "lucide-react";
import { useAuth } from "../../context/authContext/AuthContext";
import { Button } from "../../components/button/Button";
import { LoadingSpinner } from "../../components/loading/LoadingSpinner";
import { UserTour } from "../../components/onboarding/UserTour";
import consultationsService from "../../services/consultations/consultations.service";
import usersService from "../../services/users/users.service";
import chatService from "../../services/chat/chat.service";
import psychologistsPatientsService from "../../services/psychologistsPatients/psychologistsPatients.service";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const HeaderSection = styled.div`
  text-align: center;
  margin-bottom: 48px;
`;

const Title = styled.h1`
  font-size: 2.2rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 8px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.gray};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
`;

const DashboardCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 16px;
  padding: 28px;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${(props) => props.theme.shadow};
  }

  h3 {
    margin: 16px 0 8px;
    color: ${(props) => props.theme.colors.text};
    font-size: 1.15rem;
    font-weight: 600;
  }

  p {
    color: ${(props) => props.theme.colors.gray};
    font-size: 0.95rem;
    margin-bottom: 16px;
  }
`;

const CardIcon = styled.div<{ $color: string }>`
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  border-radius: 16px;
  background: ${(props) => props.$color}15;
  color: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: ${(props) => props.theme.colors.text};
  margin: 48px 0 24px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

const QuickStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 40px;
`;

const StatCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  padding: 20px;
  text-align: center;

  .number {
    font-size: 2rem;
    font-weight: 700;
    color: ${(props) => props.theme.colors.primary};
  }

  .label {
    font-size: 0.9rem;
    color: ${(props) => props.theme.colors.gray};
    margin-top: 4px;
  }
`;

interface CardData {
  icon: React.ElementType;
  color: string;
  title: string;
  desc: string;
  link?: string;
  action?: () => void;
  links?: { text: string; link: string }[];
  state?: object;
}

export default function Dashboard() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [consultations, setConsultations] = useState<any[]>([]);
  const [patientsCount, setPatientsCount] = useState(0);
  const [psychologistsCount, setPsychologistsCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [psychologistId, setPsychologistId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const userRoles = user?.roles || (user?.role ? [user.role] : []);
  const isAdmin = userRoles.includes("admin");
  const isPsychologist = userRoles.includes("psychologist");
  const isClient = userRoles.includes("client");

  const loadData = async () => {
    try {
      setIsLoading(true);
      
      if (isAdmin) {
        const [consultationsRes, patientsRes, psychologistsRes] = await Promise.all([
          consultationsService.findAll(),
          usersService.findByRole("pacient"),
          usersService.findByRole("psicologa"),
        ]);
        
        if (consultationsRes.status) setConsultations(consultationsRes.data || []);
        if (patientsRes.status) setPatientsCount(patientsRes.data?.length || 0);
        if (psychologistsRes.status) setPsychologistsCount(psychologistsRes.data?.length || 0);
      } 
      
      if (isPsychologist) {
        const [consultationsRes, patientsRes, unreadRes] = await Promise.all([
          consultationsService.findAll(),
          usersService.findByRole("pacient"),
          chatService.getUnreadCount(),
        ]);
        
        if (consultationsRes.status) setConsultations(consultationsRes.data || []);
        if (patientsRes.status) setPatientsCount(patientsRes.data?.length || 0);
        setUnreadCount(unreadRes || 0);
      } 
      
      if (isClient && user) {
        const response = await psychologistsPatientsService.findByPatient(Number(user.id));
        if (response.status && response.data && response.data.length > 0) {
          setPsychologistId(response.data[0].psychologist.id);
        }
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [userRoles, user]);

  const todayConsultationsCount = consultations.filter(c => {
    if (!c.scheduledAt) return false;
    const date = new Date(c.scheduledAt);
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  }).length;

  const finalizedCount = consultations.filter(c => c.status === "Finalizado").length;

  const getWelcomeMessage = () => {
    if (isAdmin && userRoles.length === 1) return { title: "Painel Administrativo", subtitle: "Gerencie a plataforma" };
    if (isPsychologist && userRoles.length === 1) return { title: "Painel da Psicóloga", subtitle: "Bem-vinda de volta!" };
    return { title: `Olá, ${user?.name?.split(" ")[0] || "bem-vindo"}! 👋`, subtitle: "Bem-vindo ao seu espaço de cuidado" };
  };

  const messages = getWelcomeMessage();

  const adminCards: CardData[] = [
    { icon: Users, color: theme.colors.primary, title: "Todos os Pacientes", desc: `${patientsCount} cadastrados`, link: "/admin/usuarios?filter=pacient" },
    { icon: ShieldAlert, color: "#8b5cf6", title: "Psicólogas", desc: `${psychologistsCount} cadastradas`, link: "/admin/usuarios?filter=psicologa" },
    { icon: LinkIcon, color: "#06b6d4", title: "Vínculos", desc: "Associar pacientes", link: "/admin/vincular-pacientes" },
    { icon: ClipboardList, color: theme.colors.primary, title: "Consultas", desc: `${consultations.length} total`, link: "/admin/consultas" },
    { icon: Calendar, color: theme.colors.secondary, title: "Consultas do Dia", desc: `${todayConsultationsCount} agendadas`, action: () => navigate("/admin/consultas", { state: { filter: "today" } }) },
    { icon: CheckSquare, color: theme.colors.secondary, title: "Finalizadas", desc: `${finalizedCount} concluídas`, action: () => navigate("/admin/consultas", { state: { filter: "finalized" } }) },
    { icon: MessageCircle, color: "#f59e0b", title: "Fórum", desc: "Gerenciar", links: [
      { text: "Temas", link: "/admin/forum/temas" },
      { text: "Perguntas", link: "/admin/forum/perguntas" }
    ]},
    { icon: DollarSign, color: "#10b981", title: "Financeiro", desc: "Relatórios e Receita", link: "/admin/financeiro" },
    { icon: Database, color: theme.colors.primary, title: "Sistema", desc: "Backups e Logs", link: "/admin/sistema" },
    { icon: ClipboardCheck, color: "#ec4899", title: "Avaliações", desc: "Gerenciar", link: "/admin/avaliacoes" },
  ];

  const psychologistCards: CardData[] = [
    { icon: Users, color: theme.colors.primary, title: "Meus Pacientes", desc: `${patientsCount} ativos`, link: "/psicologa/pacientes" },
    { icon: MessageCircle, color: theme.colors.secondary, title: "Mensagens", desc: unreadCount > 0 ? `${unreadCount} novas` : "Nenhuma nova", link: "/psicologa/mensagens" },
    { icon: ClipboardList, color: "#8b5cf6", title: "Histórico", desc: "Todas as consultas", link: "/psicologa/consultas" },
    { icon: Calendar, color: theme.colors.secondary, title: "Consultas do Dia", desc: `${todayConsultationsCount} agendadas`, action: () => navigate("/psicologa/consultas", { state: { filter: "today" } }) },
    { icon: CheckSquare, color: theme.colors.secondary, title: "Finalizadas", desc: `${finalizedCount} concluídas`, action: () => navigate("/psicologa/consultas", { state: { filter: "finalized" } }) },
    { icon: MessageCircle, color: "#f59e0b", title: "Fórum", desc: "Responder dúvidas", link: "/psicologa/forum" },
    { icon: ClipboardCheck, color: "#ec4899", title: "Avaliações", desc: "Criar e gerenciar", link: "/psicologa/avaliacoes" },
    { icon: Settings, color: theme.colors.gray, title: "Configurações", desc: "Seu perfil", link: "/psicologa/configuracoes" },
  ];

  const clientCards: CardData[] = [
    { icon: Calendar, color: "#7c3aed", title: "Consultas", desc: "Suas sessões agendadas", link: "/cliente/consultas" },
    { icon: BookOpen, color: "#f59e0b", title: "Diário de Emoções", desc: "Registre como está se sentindo", link: "/cliente/diario" },
    { icon: FileText, color: "#10b981", title: "Materiais", desc: "Conteúdos selecionados", link: "/cliente/materiais" },
    { icon: MessageCircle, color: "#3b82f6", title: "Mensagens", desc: "Chat com a psicólogo", link: "/cliente/chat", state: { psychologistId } },
    { icon: ClipboardCheck, color: "#e91e63", title: "Avaliações", desc: "Questionários pendentes", link: "/cliente/avaliacoes" },
    { icon: Shield, color: "#607d8b", title: "Privacidade", desc: "Gerenciar dados (LGPD)", link: "/cliente/privacidade" },
  ];

  const getCards = (): { title: string; cards: CardData[] }[] => {
    const sections: { title: string; cards: CardData[] }[] = [];
    
    if (isAdmin) {
      sections.push({ title: "Administração", cards: adminCards });
    }
    if (isPsychologist) {
      sections.push({ title: "Psicologia", cards: psychologistCards });
    }
    if (isClient) {
      sections.push({ title: "Área do Cliente", cards: clientCards });
    }
    
    return sections;
  };

  const cardSections = getCards();

  const handleCardClick = (card: CardData) => {
    if (card.action) {
      card.action();
    } else if (card.link) {
      navigate(card.link, card.state ? { state: card.state } : undefined);
    }
  };

  return (
    <Container>
      {isClient && <UserTour />}
      
      <HeaderSection>
        <Title>{messages.title}</Title>
        <Subtitle>{messages.subtitle}</Subtitle>
      </HeaderSection>

      {isLoading ? (
        <div style={{ textAlign: "center", padding: "60px" }}>
          <LoadingSpinner size="50px" />
        </div>
      ) : (
        <>
          {(isAdmin || isPsychologist) && (
            <QuickStats>
              <StatCard>
                <div className="number">{patientsCount}</div>
                <div className="label">Pacientes</div>
              </StatCard>
              <StatCard>
                <div className="number">{consultations.length}</div>
                <div className="label">Consultas</div>
              </StatCard>
              <StatCard>
                <div className="number">{todayConsultationsCount}</div>
                <div className="label">Hoje</div>
              </StatCard>
              <StatCard>
                <div className="number">{finalizedCount}</div>
                <div className="label">Finalizadas</div>
              </StatCard>
            </QuickStats>
          )}

          {cardSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <SectionTitle>{section.title}</SectionTitle>
              <Grid>
                {section.cards.map((card, index) => (
                  <DashboardCard key={`${sectionIndex}-${index}`} onClick={() => handleCardClick(card)}>
                    <CardIcon $color={card.color}>
                      <card.icon size={28} strokeWidth={1.5} />
                    </CardIcon>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                    {card.link && !card.action && (
                      <Button fullWidth variant="outline">
                        Acessar
                      </Button>
                    )}
                    {card.links && (
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {card.links.map((link, i) => (
                          <Link key={i} to={link.link} style={{ textDecoration: "none" }} onClick={(e) => e.stopPropagation()}>
                            <Button fullWidth variant="outline">
                              {link.text}
                            </Button>
                          </Link>
                        ))}
                      </div>
                    )}
                    {card.action && (
                      <Button fullWidth variant="outline">
                        Ver Lista
                      </Button>
                    )}
                  </DashboardCard>
                ))}
              </Grid>
            </div>
          ))}
        </>
      )}
    </Container>
  );
}
