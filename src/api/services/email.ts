import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');

interface EmailData {
  to: string;
  subject: string;
  html: string;
}

export async function sendWelcomeEmail(email: string, name: string) {
  const welcomeHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Bem-vindo ao Curso de AR Automotivo! 🎉</h2>

      <p>Oi ${name},</p>

      <p>Sua compra foi confirmada! Você agora tem acesso completo ao curso.</p>

      <h3>Próximos Passos:</h3>
      <ol>
        <li>Acesse nossa plataforma: <a href="${process.env.APP_URL}/login">clique aqui</a></li>
        <li>Crie sua senha de acesso</li>
        <li>Comece assistindo o Módulo 1</li>
        <li>Junte-se ao nosso grupo WhatsApp de suporte</li>
      </ol>

      <p><strong>Seu acesso é vitalício!</strong> Você pode estudar no seu ritmo, sem prazo limite.</p>

      <p>Qualquer dúvida, entre em contato via WhatsApp: ${process.env.WHATSAPP_NUMBER}</p>

      <p>Abraços,<br>
      Equipe do Curso de AR Automotivo</p>

      <hr style="margin-top: 30px; border: none; border-top: 1px solid #eee;">
      <p style="font-size: 12px; color: #999;">
        Garantia: Se não estiver satisfeito, devolvemos seus R$ 23 em 7 dias. Sem perguntas.
      </p>
    </div>
  `;

  try {
    await sgMail.send({
      to: email,
      from: process.env.SENDGRID_FROM_EMAIL || 'noreply@course.com',
      subject: '✅ Bem-vindo ao Curso de AR Automotivo!',
      html: welcomeHtml,
    });

    console.log(`Welcome email sent to ${email}`);
  } catch (error) {
    console.error('Error sending welcome email:', error);
    throw error;
  }
}

export async function sendConfirmationEmail(email: string, orderId: string) {
  const confirmationHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Compra Confirmada ✅</h2>

      <p>Sua compra do Curso de AR Automotivo foi confirmada com sucesso!</p>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>ID do Pedido:</strong> ${orderId}</p>
        <p><strong>Valor:</strong> R$ 23.00</p>
        <p><strong>Status:</strong> Pago</p>
      </div>

      <p>Você receberá um email com instruções de acesso em breve.</p>

      <p>Obrigado pela confiança!</p>
    </div>
  `;

  try {
    await sgMail.send({
      to: email,
      from: process.env.SENDGRID_FROM_EMAIL || 'noreply@course.com',
      subject: 'Pedido Confirmado - Curso de AR Automotivo',
      html: confirmationHtml,
    });

    console.log(`Confirmation email sent to ${email}`);
  } catch (error) {
    console.error('Error sending confirmation email:', error);
    throw error;
  }
}
