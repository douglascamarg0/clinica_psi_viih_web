import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, FormGroup, Select, ErrorMessage, SuccessMessage } from './styles';
import { theme } from '../../styles/theme';
import { Input } from '../../components/input/Input';
import { Button } from '../../components/button/Button';
import { useAuth } from '../../context/authContext/AuthContext';
import usersService from '../../services/users/users.service';
import consultationsService, { CreateConsultationDto } from '../../services/consultations/consultations.service';
import { User } from '../../services/auth/auth.service';

export default function ScheduleAppointment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [patients, setPatients] = useState<User[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<number | ''>('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setIsLoading(true);
      const result = await usersService.findByRole('pacient');
      if (result.status && result.data) {
        setPatients(result.data);
      } else {
        setError('Erro ao carregar pacientes');
      }
    } catch (err: any) {
      console.error('Erro ao carregar pacientes:', err);
      setError('Erro ao carregar pacientes. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedPatientId || !date || !time) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    try {
      setIsLoading(true);
      
      // Combina data e hora em um formato ISO
      const scheduledAt = new Date(`${date}T${time}:00`).toISOString();

      const consultationData: CreateConsultationDto = {
        patientId: Number(selectedPatientId),
        scheduledAt,
      };

      const result = await consultationsService.create(consultationData);

      if (result.status && result.data) {
        setSuccess('Consulta agendada com sucesso!');
        setTimeout(() => {
          navigate('/psicologa');
        }, 2000);
      } else {
        setError(result.message || 'Erro ao agendar consulta');
      }
    } catch (err: any) {
      console.error('Erro ao agendar consulta:', err);
      setError(err.response?.data?.message || 'Erro ao agendar consulta. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <Link to="/psicologa" style={{ color: theme.colors.primary }}>Voltar</Link>
      <h1 style={{ margin: '24px 0' }}>Agendar Consulta</h1>

      {error && <ErrorMessage>{error}</ErrorMessage>}
      {success && <SuccessMessage>{success}</SuccessMessage>}

      <form onSubmit={handleSubmit}>
        <FormGroup>
          <label>Paciente</label>
          <Select
            value={selectedPatientId}
            onChange={(e) => setSelectedPatientId(e.target.value ? Number(e.target.value) : '')}
            disabled={isLoading}
            required
          >
            <option value="">Selecione um paciente</option>
            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.name} ({patient.email})
              </option>
            ))}
          </Select>
        </FormGroup>

        <FormGroup>
          <label>Data</label>
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            disabled={isLoading}
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </FormGroup>

        <FormGroup>
          <label>Hora</label>
          <Input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            disabled={isLoading}
            required
          />
        </FormGroup>

        <Button type="submit" fullWidth disabled={isLoading || patients.length === 0}>
          {isLoading ? 'Agendando...' : 'Agendar Consulta'}
        </Button>
      </form>

      {patients.length === 0 && !isLoading && (
        <p style={{ marginTop: '16px', color: '#666' }}>
          Nenhum paciente cadastrado no sistema.
        </p>
      )}
    </Container>
  );
}