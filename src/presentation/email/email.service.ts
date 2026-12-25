import nodemailer from 'nodemailer';

export interface SendMailOptions {
  to: string | string[];
  subject: string;
  htmlBody: string;
  attachments: Attachment[];
}

export interface Attachment {
  filename: string;
  path: string
}

export class EmailService {
  private transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: '',
      pass: '',
    }
  });

  constructor() { }

  async sendEmail(opts: SendMailOptions): Promise<boolean> {
    const { to, subject, htmlBody, attachments = [] } = opts;

    try {
      const sentInformation = await this.transporter.sendMail({
        to,
        subject,
        html: htmlBody,
        attachments,
      });

      return true;
    } catch (error) {
      return false;
    }
  }

  async sendEmailWithFSLogs(to: string | string[]) {
    const subject = 'Logs de sistema - NOC';
    const htmlBody = `
      <h3>Logs de sistema - NOC</h3>
      <p>Test de logs de sistema NOC</p>
      <p>Ver logs adjuntos</p>
    `;

    const attachments: Attachment[] = [
      {
        filename: 'logs-all.log',
        path: './logs/logs-all.log',
      },
      {
        filename: 'logs-low.log',
        path: './logs/logs-low.log',
      },
      {
        filename: 'logs-medium.log',
        path: './logs/logs-medium.log',
      },
      {
        filename: 'logs-high.log',
        path: './logs/logs-high.log',
      },
    ];

    return this.sendEmail({ to, subject, htmlBody, attachments });
  }
}