import { jsPDF } from "jspdf";

// Para usar imagens no jsPDF, precisamos convertê-las para Base64 ou garantir que estão carregadas
// Uma abordagem simples é carregar a imagem em um elemento Image e depois desenhar
const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(img);
    img.onerror = reject;
  });
};

const logo = require('../assets/image/logo.png');
const qrcode = require('../assets/qrcode.png');

export const generatePDF = async (content: string, sessionDate: string) => {
  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let y = margin;

    // Carregar imagens
    const [logoImg, qrImg] = await Promise.all([
      loadImage(logo),
      loadImage(qrcode)
    ]);

    // === HEADER ===

    // Logo (Esquerda)
    const logoWidth = 30;
    const logoHeight = (logoImg.height * logoWidth) / logoImg.width;
    doc.addImage(logoImg, 'PNG', margin, y, logoWidth, logoHeight);

    // Dados de Contato (Direita)
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    const contactX = pageWidth - margin;
    doc.text("Telefone: (11) 98765-4321", contactX, y + 5, { align: "right" });
    doc.text("Site: https://psicologiavitoria.com.br", contactX, y + 10, { align: "right" });
    doc.text("Email: contato@psicologiavitoria.com.br", contactX, y + 15, { align: "right" });

    y += Math.max(logoHeight, 20) + 10;

    // Linha separadora
    doc.setDrawColor(77, 182, 172); // #4DB6AC
    doc.setLineWidth(0.5);
    doc.line(margin, y, pageWidth - margin, y);
    y += 15;

    // === TÍTULO ===
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(77, 182, 172); // #4DB6AC
    doc.text("Feedback da Sessão", pageWidth / 2, y, { align: "center" });
    y += 8;

    // Data
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(100, 100, 100);
    doc.text(`Sessão realizada em: ${new Date(sessionDate).toLocaleDateString('pt-BR')}`, pageWidth / 2, y, { align: "center" });
    y += 20;

    // === CONTEÚDO ===
    doc.setFontSize(11);
    doc.setTextColor(40, 40, 40);
    doc.setFont("helvetica", "normal");

    // Quebra de texto automática
    const textWidth = pageWidth - (margin * 2);
    const splitText = doc.splitTextToSize(content, textWidth);

    // Verifica se precisa de nova página
    if (y + (splitText.length * 7) > pageHeight - margin - 40) { // 40mm para footer
      // Lógica simples de paginação se necessário, mas para feedback curto ok.
      // Se for longo, jsPDF continua escrevendo. 
      // Vamos iterar para ser seguros.
      for (let i = 0; i < splitText.length; i++) {
        if (y > pageHeight - margin - 40) {
          doc.addPage();
          y = margin;
        }
        doc.text(splitText[i], margin, y);
        y += 6; // line height
      }
    } else {
      doc.text(splitText, margin, y);
      y += (splitText.length * 6);
    }

    // === FOOTER (Posição fixa no final da página ou após conteúdo se couber) ===
    // Vamos fazer footer fixo no final da primeira página se couber, senão última.
    // Simples: Footer no final da página atual se houver espaço, senão nova página.

    let footerY = pageHeight - 35;
    if (y > footerY) {
      doc.addPage();
      y = margin;
    }

    // Linha do footer
    doc.setDrawColor(220, 220, 220);
    doc.line(margin, footerY, pageWidth - margin, footerY);
    footerY += 5;

    // QR Code (Direita)
    const qrSize = 25;
    doc.addImage(qrImg, 'PNG', pageWidth - margin - qrSize, footerY, qrSize, qrSize);

    // Texto Footer (Esquerda)
    const currentDate = new Date().toLocaleString('pt-BR');
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);
    doc.text(`Gerado em: ${currentDate}`, margin, footerY + 5);
    doc.text("© 2025 Dra. Vitória - Todos os direitos reservados", margin, footerY + 10);

    // Salvar PDF
    const filename = `feedback-${new Date(sessionDate).toISOString().split('T')[0]}.pdf`;
    doc.save(filename);

  } catch (error) {
    console.error("Erro ao gerar PDF:", error);
    alert("Erro ao gerar PDF. Por favor, tente novamente.");
  }
};