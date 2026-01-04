// src/utils/generatePDF.ts
// Logo + QR Code como imagens
const logo = require('../assets/image/logo.png');
const qrcode = require('../assets/qrcode.png');

export const generatePDF = (content: string, sessionDate: string) => {
  const currentDate = new Date().toLocaleString('pt-BR');
  const siteUrl = 'https://psicologiavitoria.com.br';

  const printWindow = window.open('', '', 'height=800,width=900');
  if (!printWindow) return;

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8" />
      <title>Feedback da Sessão - ${sessionDate}</title>
      <style>
        @page {
          margin: 1.2cm;
          size: A4;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          background: #f9f9f9;
          padding: 20px;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 20px;
          border-bottom: 2px solid #4DB6AC;
          margin-bottom: 30px;
        }
        .logo img {
          height: 60px;
        }
        .contact {
          text-align: right;
          font-size: 0.9rem;
          color: #555;
        }
        .contact p {
          margin: 4px 0;
        }
        .contact a {
          color: #4DB6AC;
          text-decoration: none;
        }
        h1 {
          text-align: center;
          color: #4DB6AC;
          font-size: 1.8rem;
          margin: 0 0 8px;
        }
        .session-date {
          text-align: center;
          color: #666;
          font-size: 1rem;
          margin-bottom: 30px;
        }
        .feedback {
          white-space: pre-line;
          font-size: 1.05rem;
          line-height: 1.8;
          color: #444;
        }
        .feedback strong {
          color: #4DB6AC;
        }
        footer {
          margin-top: 50px;
          padding-top: 20px;
          border-top: 1px dashed #ddd;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          color: #777;
        }
        .qrcode img {
          width: 90px;
          height: 90px;
          border: 1px solid #eee;
          padding: 4px;
          border-radius: 8px;
          background: white;
        }
        @media print {
          body { background: white; padding: 0; }
          .container { box-shadow: none; border-radius: 0; }
          footer { page-break-inside: avoid; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <header>
          <div class="logo">
            <img src="${logo}" alt="Logo Dra. Vitória" />
          </div>
          <div class="contact">
            <p><strong>Telefone:</strong> (11) 98765-4321</p>
            <p><strong>Site:</strong> <a href="${siteUrl}" target="_blank">${siteUrl}</a></p>
            <p><strong>Email:</strong> contato@psicologiavitoria.com.br</p>
          </div>
        </header>

        <h1>Feedback da Sessão</h1>
        <div class="session-date">
          Sessão realizada em: ${new Date(sessionDate).toLocaleDateString('pt-BR')}
        </div>

        <div class="feedback">
          ${content.replace(/\n/g, '<br>')}
        </div>

        <footer>
          <div>
            Gerado em: ${currentDate}<br>
            © 2025 Dra. Vitória - Todos os direitos reservados
          </div>
          <div class="qrcode">
            <img src="${qrcode}" alt="QR Code do site" />
          </div>
        </footer>
      </div>
    </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.focus();

  // Espera carregar imagens
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 600);
};