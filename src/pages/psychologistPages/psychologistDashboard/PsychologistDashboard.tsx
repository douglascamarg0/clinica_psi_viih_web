import { Link } from 'react-router-dom';
import { Grid } from './styles';
import { Users, Calendar, MessageCircle, FileText } from 'lucide-react';
import { theme } from '../../../styles/theme';
import { Card } from '../../../components/card/Card';
import { Button } from '../../../components/button/Button';

export default function PsychologistDashboard() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '40px 0' }}>Painel da Psicóloga</h1>
      <Grid>
        <Card>
          <Users size={32} color={theme.colors.primary} />
          <h3>Clientes Ativos</h3>
          <p>12 pacientes</p>
          <Link to="/psicologa/chat/1"><Button fullWidth>Ver</Button></Link>
        </Card>
        <Card>
          <Calendar size={32} color={theme.colors.secondary} />
          <h3>Consultas Hoje</h3>
          <p>3 agendadas</p>
          <Link to="/psicologa/agendar"><Button fullWidth variant="secondary">Agendar</Button></Link>
        </Card>
        <Card>
          <MessageCircle size={32} color={theme.colors.accent} />
          <h3>Mensagens</h3>
          <p>5 não lidas</p>
          <Link to="/psicologa/chat/1"><Button fullWidth variant="accent">Abrir</Button></Link>
        </Card>
      </Grid>
    </div>
  );
}