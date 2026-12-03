type EmailPayload = {
  to: string;
  from: string;
  subject: string;
  html: string;
  text: string;
};

interface Env {
  EMAIL: {
    send(message: EmailPayload): Promise<{ messageId: string }>;
  };
}

const inviteLinks = {
  whatsappGroup: "https://chat.whatsapp.com/Efww0RxpsHa8UuJ7UbYy7I",
  whatsappChannel: "https://whatsapp.com/channel/0029VbC6vQQGZNCyyxLb1s3t",
  facebook: "https://www.facebook.com/profile.php?id=61592454388414",
};

const invitationText = [
  "🤝 CONVITE VIP | Geral",
  "",
  "Bem-vindo(a) ao Futuro da Criação de Conteúdo! 🤖✨",
  "",
  "Fala, criador(a)! Que bom ter você no time do Grupo Automações Comerciais Integradas! 🚀⚙️",
  "Aqui neste canal VIP você vai receber atualizações, dicas de prompts e estratégias para dominar as redes sociais usando nossa Inteligência Artificial.",
  "",
  "Gere Conteúdo com IA.",
  "Venda Automaticamente.",
  "",
  "Criador(a) de conteúdo digital",
  "",
  "\"Automações Comerciais Integradas\" é uma solução digital projetada para validar ideias lucrativas.",
  "A plataforma que une Inteligência Artificial, Telegram e Instagram para criar um ecossistema de vendas automático.",
  "",
  "CANAIS E COMUNIDADES OFICIAIS",
  "",
  `Grupo VIP — Ofertas Shopee: ${inviteLinks.whatsappGroup}`,
  `Canal do WhatsApp: ${inviteLinks.whatsappChannel}`,
  `Facebook: ${inviteLinks.facebook}`,
  "",
  "Se você não solicitou este convite, pode ignorar esta mensagem.",
].join("\n");

const invitationHtml = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Convite VIP</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f2f5f8;font-family:Arial,Helvetica,sans-serif;color:#243447;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
      Seu convite VIP para o Grupo Automações Comerciais Integradas.
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f2f5f8;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:32px 36px;background-color:#142b45;color:#ffffff;">
                <p style="margin:0 0 12px;font-size:13px;font-weight:bold;letter-spacing:1px;color:#a8d7ce;">CONVITE VIP | GERAL</p>
                <h1 style="margin:0;font-size:28px;line-height:1.25;color:#ffffff;">Bem-vindo(a) ao Futuro da Criação de Conteúdo! 🤖✨</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 36px 12px;">
                <p style="margin:0 0 16px;font-size:17px;line-height:1.6;">Fala, criador(a)!</p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.7;">Fala, criador(a)! Que bom ter você no time do <strong>Grupo Automações Comerciais Integradas</strong>! 🚀⚙️ Aqui neste canal VIP você vai receber atualizações, dicas de prompts e estratégias para dominar as redes sociais usando nossa Inteligência Artificial.</p>
                <p style="margin:0 0 8px;font-size:18px;line-height:1.5;font-weight:bold;color:#142b45;">Gere Conteúdo com IA.</p>
                <p style="margin:0 0 16px;font-size:18px;line-height:1.5;font-weight:bold;color:#142b45;">Venda Automaticamente.</p>
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Criador(a) de conteúdo digital</p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.7;"><strong>“Automações Comerciais Integradas”</strong> é uma solução digital projetada para validar ideias lucrativas.</p>
                <p style="margin:0 0 24px;font-size:16px;line-height:1.7;">A plataforma que une Inteligência Artificial, Telegram e Instagram para criar um ecossistema de vendas automático.</p>
                <h2 style="margin:0 0 12px;font-size:18px;line-height:1.4;color:#142b45;">Canais e comunidades oficiais</h2>
                <p style="margin:0 0 20px;font-size:15px;line-height:1.6;">Entre no grupo VIP para acompanhar a comunidade e as ofertas.</p>
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 24px;">
                  <tr>
                    <td align="center" bgcolor="#087f6e" style="border-radius:6px;">
                      <a href="${inviteLinks.whatsappGroup}" target="_blank" style="display:inline-block;padding:14px 22px;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;">Entrar no grupo VIP</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 10px;font-size:15px;line-height:1.6;"><a href="${inviteLinks.whatsappChannel}" target="_blank" style="color:#087f6e;font-weight:bold;">Siga o canal no WhatsApp</a></p>
                <p style="margin:0 0 24px;font-size:15px;line-height:1.6;"><a href="${inviteLinks.facebook}" target="_blank" style="color:#087f6e;font-weight:bold;">Acompanhe nossa página no Facebook</a></p>
                <p style="margin:0;font-size:13px;line-height:1.6;color:#5d6b78;">Se você não solicitou este convite, pode ignorar esta mensagem.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 36px;background-color:#f7f9fb;font-size:12px;line-height:1.5;color:#687785;">
                Automações Comerciais Integradas
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST") {
      return new Response("Use POST to send the test email.", { status: 405 });
    }

    const response = await env.EMAIL.send({
      to: "automacoescomerciais@gmail.com",
      from: "welcome@mail.automacoescomerciais.com.br",
      subject: "🤝 Convite VIP | Geral",
      text: invitationText,
      html: invitationHtml,
    });

    return Response.json({ messageId: response.messageId });
  },
};
