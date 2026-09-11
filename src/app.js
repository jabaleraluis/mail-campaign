import { sendEmails } from './controllers/campaignController.js';
import { bouncedEmails } from './data/bounced_emails.js';
import clientesRaw from './data/demoEmails.json' with { type: 'json' };

const clientList = clientesRaw
  .map((user) => ({
    email: user.email.trim(),
    name: user.name.split(',')[0].trim(),
  }))
  .filter((client) => !bouncedEmails.has(client.email.toLowerCase()));

const omittedCount = clientesRaw.length - clientList.length;

async function startMailing() {
  console.log(
    `Iniciando envíos... ${clientList.length} destinatarios (${omittedCount} omitidos por rebote).`,
  );

  for (const client of clientList) {
    try {
      await sendEmails(client.email, client.name);

      await new Promise((resolve) => setTimeout(resolve, 2000));
    } catch (error) {
      console.log(`Registro omitido por error en: ${client.email}`);
    }
  }

  console.log('Proceso de mailing completado.');
}

startMailing();
