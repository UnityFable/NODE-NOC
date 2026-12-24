import fs from 'fs';
import { LogDataSource } from '../../domain/datasources/log.datasource.ts';
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity.ts';

export class FileSystemDataSource implements LogDataSource {
  private readonly logPath = 'logs/';

  private readonly logSeverityPaths = {
    all: 'logs/logs-all.log',
    [LogSeverityLevel.low]: 'logs/logs-low.log',
    [LogSeverityLevel.medium]: 'logs/logs-medium.log',
    [LogSeverityLevel.high]: 'logs/logs-high.log',
  }
  // private readonly allLogsPath = 'logs/logs-all.log';
  // private readonly lowLogsPath = 'logs/logs-low.log';
  // private readonly mediumLogsPath = 'logs/logs-medium.log';
  // private readonly highLogsPath = 'logs/logs-high.log';

  constructor() {
    this.createLogsFiles();
  }

  private createLogsFiles = () => {
    if (!fs.existsSync(this.logPath)) {
      fs.mkdirSync(this.logPath);
    }
    Object.values(this.logSeverityPaths).forEach(path => {
      if (fs.existsSync(path)) return;
      fs.writeFileSync(path, '');
    });
  }

  async saveLog(log: LogEntity): Promise<void> {
    const logAsJson = `${JSON.stringify(log)}\n`;

    fs.appendFileSync(this.logSeverityPaths.all, logAsJson);
    fs.appendFileSync(this.logSeverityPaths[log.level], logAsJson);
  }

  private getLogsFromFile = (path: string): LogEntity[] => {
    const content = fs.readFileSync(path, 'utf-8');
    const logs = content.split('\n').map(log => LogEntity.fromJson(log));

    return logs;
  }

  async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
    return this.getLogsFromFile(this.logSeverityPaths[severityLevel]);
  }
}