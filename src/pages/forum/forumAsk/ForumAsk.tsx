// src/pages/Forum/Ask/ForumAsk.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Container,
  BackLink,
  Title,
  Subtitle,
  Form,
  FormGroup,
  Label,
  Select,
  ErrorMessage,
  SubmitButton
} from './styles';
import { Input } from '../../../components/input/Input';
import { Textarea } from '../../../components/textArea/TextArea';

const themes = [
  { value: '', label: 'Selecione um tema...' },
  { value: 'ansiedade', label: 'Ansiedade e Estresse' },
  { value: 'relacionamentos', label: 'Relacionamentos' },
  { value: 'autoestima', label: 'Autoestima e Autoconhecimento' },
  { value: 'outro', label: 'Outro' },
];

const genders = [
  { value: '', label: 'Prefiro não dizer' },
  { value: 'feminino', label: 'Feminino' },
  { value: 'masculino', label: 'Masculino' },
  { value: 'outro', label: 'Outro' },
];

export default function ForumAsk() {
  const [form, setForm] = useState({
    idade: '',
    sexo: '',
    tema: '',
    pergunta: ''
  });

  const [errors, setErrors] = useState({
    tema: false,
    pergunta: false
  });

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: false }));
    }
  };

  const validate = () => {
    const newErrors = {
      tema: !form.tema,
      pergunta: !form.pergunta.trim()
    };
    setErrors(newErrors);
    return !newErrors.tema && !newErrors.pergunta;
  };

  const handleSubmit = () => {
    if (validate()) {
      alert('Pergunta enviada anonimamente! Em breve, a Dra. Vitória responderá.');
      setForm({ idade: '', sexo: '', tema: '', pergunta: '' });
    }
  };

  return (
    <Container>
      <BackLink to="/forum">Voltar</BackLink>
      <Title>Fazer uma Pergunta Anônima</Title>
      <Subtitle>
        Sua identidade é 100% protegida. Preencha apenas o que desejar.
      </Subtitle>

      <Form>
        <FormGroup>
          <Label>Idade (opcional)</Label>
          <Input
            type="number"
            min="13"
            max="120"
            placeholder="Ex: 28"
            value={form.idade}
            onChange={e => handleChange('idade', e.target.value)}
          />
        </FormGroup>

        <FormGroup>
          <Label>Sexo (opcional)</Label>
          <Select
            value={form.sexo}
            onChange={e => handleChange('sexo', e.target.value)}
          >
            {genders.map(g => (
              <option key={g.value} value={g.value}>{g.label}</option>
            ))}
          </Select>
        </FormGroup>

        <FormGroup>
          <Label>Tema *</Label>
          <Select
            value={form.tema}
            onChange={e => handleChange('tema', e.target.value)}
            $hasError={errors.tema}
          >
            {themes.map(t => (
              <option key={t.value} value={t.value} disabled={!t.value}>
                {t.label}
              </option>
            ))}
          </Select>
          {errors.tema && <ErrorMessage>Selecione um tema</ErrorMessage>}
        </FormGroup>

        <FormGroup>
          <Label>Pergunta *</Label>
          <Textarea
            value={form.pergunta}
            onChange={e => handleChange('pergunta', e.target.value)}
            placeholder="Descreva sua dúvida ou sentimento..."
            rows={6}
            $hasError={errors.pergunta}
          />
          {errors.pergunta && <ErrorMessage>Escreva sua pergunta</ErrorMessage>}
        </FormGroup>

        <SubmitButton
          onClick={handleSubmit}
          disabled={!form.tema || !form.pergunta.trim()}
          fullWidth
        >
          Enviar Pergunta   
        </SubmitButton>
      </Form>
    </Container>
  );
}