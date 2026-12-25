import { EmailService } from '../../../presentation/email/email.service.ts';
import { LogEntity, LogSeverityLevel } from '../../entities/log.entity.ts';
import { LogRepository } from '../../repository/log.repository.ts';

interface SendLogEmailUseCase {
  execute: (to: string | string[]) => Promise<boolean>;
}

const origin = 'send-logs.ts';

export class SendLogsEmail implements SendLogEmailUseCase {
  constructor(
    private readonly emailService: EmailService,
    private readonly logRepository: LogRepository,
  ) { }

  async execute(to: string | string[]): Promise<boolean> {
    try {
      const sent = this.emailService.sendEmailWithFSLogs(to);
      if (!sent) throw new Error('Email not sent');
      const log = new LogEntity({level: LogSeverityLevel.low, message: `Email sent`, origin})
      this.logRepository.saveLog(log);
      return true;
    } catch (error) {
      const log = new LogEntity({level: LogSeverityLevel.high, message: `Email not sent: ${error}`, origin})
      this.logRepository.saveLog(log);
      return false;
    }
  };
}