import { LogDataSource } from '../../domain/datasources/log.datasource.ts';
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity.ts';
import { LogRepository } from '../../domain/repository/log.repository.ts';

export class LogRepositoryImpl implements LogRepository {
  constructor(
    private readonly logDataSource: LogDataSource
  ) { }

  async saveLog(log: LogEntity): Promise<void> {
    this.logDataSource.saveLog(log);
  }
  async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
    return this.logDataSource.getLogs(severityLevel);
  }
}