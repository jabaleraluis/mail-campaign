import { sendEmails } from './controllers/campaignController.js';
import clientesRaw from './data/emails.json' with { type: 'json' };

const clientList = clientesRaw.map((user) => ({
  email: user.email,
  name: user.name,
}));

async function startMailing() {
  console.log('Iniciando envíos...');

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
