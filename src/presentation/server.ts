import { CheckService } from '../domain/use-cases/checks/check-service.ts';
import { SendLogsEmail } from '../domain/use-cases/email/send-logs.ts';
import { FileSystemDataSource } from '../infraestructure/datasources/file-system.datasource.ts';
import { LogRepositoryImpl } from '../infraestructure/repositories/log-impl.repository.ts';
import { CronService } from './cron/cron-service.ts';
import { EmailService } from './email/email.service.ts';

const fsRepository = new LogRepositoryImpl(new FileSystemDataSource());
const emailService = new EmailService();

export class ServerApp {
  constructor() { }

  public static start() {
    console.log('Server Started...');

    // new SendLogsEmail(emailService, fsRepository).execute(['']);
    // const emailService = new EmailService();
    // emailService.sendEmailWithFSLogs(['']);

    CronService.createJob(
      '*/5 * * * * *',
      () => {
        const url = 'https://google.com';
        new CheckService(
          fsRepository,
          () => console.log(`${url} is ok`),
          (error) => console.log(error),
        ).execute(url);
      },
    );
  }
}