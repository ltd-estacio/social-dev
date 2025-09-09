import emailjs from '@emailjs/browser';

// Configurações do EmailJS
// Para usar em produção, configure estas variáveis no .env
const EMAIL_SERVICE_ID = process.env.REACT_APP_EMAIL_SERVICE_ID || 'your_service_id';
const EMAIL_TEMPLATE_ID = process.env.REACT_APP_EMAIL_TEMPLATE_ID || 'your_template_id';
const EMAIL_PUBLIC_KEY = process.env.REACT_APP_EMAIL_PUBLIC_KEY || 'your_public_key';

export interface EmailData {
  from_name: string;
  from_email: string;
  subject: string;
  category: string;
  message: string;
}

export const sendEmail = async (data: EmailData): Promise<boolean> => {
  try {
    // Inicializar EmailJS com a chave pública
    emailjs.init(EMAIL_PUBLIC_KEY);

    // Enviar email
    const response = await emailjs.send(
      EMAIL_SERVICE_ID,
      EMAIL_TEMPLATE_ID,
      {
        from_name: data.from_name,
        from_email: data.from_email,
        subject: data.subject,
        category: data.category,
        message: data.message,
        to_name: 'Equipe SocialDev',
        reply_to: data.from_email,
      }
    );

    console.log('Email enviado com sucesso:', response);
    return true;
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    return false;
  }
};

// Função para validar se o EmailJS está configurado
export const isEmailConfigured = (): boolean => {
  return !!(EMAIL_SERVICE_ID !== 'your_service_id' && 
           EMAIL_TEMPLATE_ID !== 'your_template_id' && 
           EMAIL_PUBLIC_KEY !== 'your_public_key');
};
