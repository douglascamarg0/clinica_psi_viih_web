import { Consultation } from '../services/consultations/consultations.service';

/**
 * Verifica se um novo agendamento de 1 hora conflita com consultas existentes.
 * @param checkDate Data no formato YYYY-MM-DD
 * @param checkTime Hora no formato HH:mm
 * @param existingConsultations Lista de consultas atuais
 * @param excludeConsultationId (Opcional) ID para excluir da verificação (útil em reagendamentos)
 */
export const isTimeConflict = (
    checkDate: string,
    checkTime: string,
    existingConsultations: Consultation[],
    excludeConsultationId?: number
): boolean => {
    if (!checkDate || !checkTime) return false;

    const newStart = new Date(`${checkDate}T${checkTime}:00`);
    const newEnd = new Date(newStart.getTime() + 60 * 60 * 1000);

    return existingConsultations.some((c) => {
        // Ignora a própria consulta se for um reagendamento
        if (excludeConsultationId && c.id === excludeConsultationId) return false;

        // Ignora consultas canceladas
        if (c.status === 'Cancelado' || c.status === 'cancelled') return false;

        const existingStart = new Date(c.scheduledAt);
        const existingEnd = new Date(existingStart.getTime() + 60 * 60 * 1000);

        // Conflito ocorre se (InícioN < FimE) E (InícioE < FimN)
        return newStart < existingEnd && existingStart < newEnd;
    });
};
