# Integração com Google Meet

## Limitações do Google Meet

O Google Meet **não oferece uma API pública** para embedar videochamadas diretamente em aplicações web como o Jitsi Meet faz. Por isso, a implementação atual abre o Google Meet em uma nova janela.

## Opções de Integração

### Opção 1: Links Simples (Implementação Atual)
A implementação atual gera links do Google Meet. **Nota**: Os links gerados desta forma podem não funcionar, pois o Google Meet requer códigos de reunião válidos criados através de suas APIs.

### Opção 2: Google Calendar API (Recomendado)
Para criar reuniões reais do Google Meet, você precisa usar a **Google Calendar API** no backend:

1. **Configurar OAuth 2.0 no Google Cloud Console**
   - Criar um projeto no [Google Cloud Console](https://console.cloud.google.com/)
   - Habilitar a Google Calendar API
   - Criar credenciais OAuth 2.0
   - Configurar URIs de redirecionamento

2. **No Backend (Node.js/Express exemplo)**:
```javascript
const { google } = require('googleapis');

async function createGoogleMeet(consultationId, psychologistEmail) {
  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );

  auth.setCredentials({
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN
  });

  const calendar = google.calendar({ version: 'v3', auth });

  const event = {
    summary: `Consulta Psicológica - ${consultationId}`,
    description: 'Consulta online via Google Meet',
    start: {
      dateTime: new Date().toISOString(),
      timeZone: 'America/Sao_Paulo',
    },
    end: {
      dateTime: new Date(Date.now() + 3600000).toISOString(), // +1 hora
      timeZone: 'America/Sao_Paulo',
    },
    attendees: [
      { email: psychologistEmail },
    ],
    conferenceData: {
      createRequest: {
        requestId: `meet-${consultationId}-${Date.now()}`,
        conferenceSolutionKey: { type: 'hangoutsMeet' },
      },
    },
  };

  const response = await calendar.events.insert({
    calendarId: 'primary',
    resource: event,
    conferenceDataVersion: 1,
  });

  return response.data.conferenceData.entryPoints[0].uri; // Link do Google Meet
}
```

3. **No Frontend**, atualizar o `useEffect` para buscar o link do backend:
```typescript
useEffect(() => {
  if (videoProvider === "google-meet" && id && !meetLink) {
    // Buscar link do Google Meet do backend
    fetch(`/api/consultations/${id}/meet-link`, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setMeetLink(data.meetLink))
      .catch(err => console.error("Erro ao criar reunião", err));
  }
}, [videoProvider, id, meetLink]);
```

### Opção 3: Google Meet API (Beta)
O Google lançou uma API específica para o Meet, mas está em beta e requer aprovação. Consulte: [Google Meet API](https://developers.google.com/meet/api)

## Alternativas

Se você precisa de uma integração mais direta (embed), considere:
- **Zoom SDK**: Oferece SDK para embedar videochamadas
- **Twilio Video**: API completa para videochamadas
- **Agora.io**: Plataforma de vídeo com SDK
- **Jitsi Meet**: Continua sendo a opção mais simples e open-source

## Como Alternar entre Jitsi e Google Meet

No arquivo `VideoCall.tsx`, linha 45, altere o valor de `videoProvider`:
- `"jitsi"` - Usa Jitsi Meet (embed direto)
- `"google-meet"` - Usa Google Meet (abre em nova janela)





