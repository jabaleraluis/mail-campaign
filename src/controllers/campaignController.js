import { resendClient } from '../config/resend.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function sendEmails(email, name) {
  try {
    const templatePath = path.join(__dirname, '../templates/RJ/promv3.html');
    let htmlContent = fs.readFileSync(templatePath, 'utf8');

    htmlContent = htmlContent.replace('{{name}}', name);

    const { data, err } = await resendClient.emails.send({
      from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
      to: [email],
      subject: `Promociones de septiembre✨`,
      reply_to: 'promociones@redrejuvenece.info',
      html: htmlContent,
    });

    if (err) {
      throw new Error(err.message);
    }

    console.log(`Enviado con éxito a: ${email}. ID: ${data.id}`);
    return data;
  } catch (error) {
    console.error(`Error enviando a [${email}]:`, error.message);
    throw error;
  }
}
