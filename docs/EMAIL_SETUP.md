# Configuração do EmailJS

Para habilitar o envio de emails na página de Help, siga os passos abaixo:

## 1. Criar conta no EmailJS

1. Acesse [https://www.emailjs.com/](https://www.emailjs.com/)
2. Crie uma conta gratuita
3. Confirme seu email

## 2. Configurar um serviço de email

1. No dashboard do EmailJS, clique em "Email Services"
2. Clique em "Add New Service"
3. Escolha seu provedor de email (Gmail, Outlook, etc.)
4. Siga as instruções para conectar sua conta
5. Anote o **Service ID** gerado

## 3. Criar um template de email

1. Clique em "Email Templates"
2. Clique em "Create New Template"
3. Configure o template com as seguintes variáveis:

```
Assunto: Nova mensagem de contato - {{subject}}

Olá equipe SocialDev,

Você recebeu uma nova mensagem através do formulário de contato:

**Nome:** {{from_name}}
**Email:** {{from_email}}
**Categoria:** {{category}}
**Assunto:** {{subject}}

**Mensagem:**
{{message}}

---
Para responder, utilize o email: {{reply_to}}
```

4. Anote o **Template ID** gerado

## 4. Obter a chave pública

1. Vá para "Account" → "General"
2. Copie a **Public Key**

## 5. Configurar variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto com:

```env
REACT_APP_EMAIL_SERVICE_ID=seu_service_id
REACT_APP_EMAIL_TEMPLATE_ID=seu_template_id
REACT_APP_EMAIL_PUBLIC_KEY=sua_public_key
```

## 6. Testar a configuração

1. Reinicie o servidor de desenvolvimento
2. Acesse a página de Help
3. Preencha o formulário de contato
4. Verifique se o email foi recebido

## Troubleshooting

### Erro de CORS
Se você receber erros de CORS, certifique-se de:
- Adicionar seu domínio nas configurações do EmailJS
- Para desenvolvimento local, adicione `http://localhost:3000`

### Email não enviado
- Verifique se todas as variáveis de ambiente estão corretas
- Confirme se o serviço de email está ativo no dashboard
- Verifique os logs do navegador para mais detalhes

### Limites da conta gratuita
- EmailJS oferece 200 emails/mês na conta gratuita
- Para mais emails, considere fazer upgrade do plano

## Segurança

- A chave pública pode ser exposta no frontend
- As chaves de serviço ficam protegidas no lado do EmailJS
- Configure rate limiting no EmailJS para evitar spam
- Considere adicionar captcha para formulários em produção
