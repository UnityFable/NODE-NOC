export enum LogSeverityLevel {
  low = 'low',
  medium = 'medium',
  high = 'high',
}

export interface LogEntityOptions {
  level: LogSeverityLevel;
  message: string;
  origin: string;
  createdAt?: Date;
}

export class LogEntity {
  public level: LogSeverityLevel;
  public message: string;
  public origin: string;
  public createdAt: Date;

  constructor(options: LogEntityOptions) {
    const { level, message, origin, createdAt } = options;
    this.level = level;
    this.message = message;
    this.origin = origin;
    this.createdAt = createdAt || new Date();
  }

  static fromJson = (json: string): LogEntity => {
    const { level, message, createdAt, origin } = JSON.parse(json);
    if (!level) throw new Error('Level is required');
    if (!message) throw new Error('Message is required');
    if (!createdAt) throw new Error('CreatedAt is required');

    const log = new LogEntity({ level, message, origin });
    log.createdAt = new Date(createdAt);
    return log;
  }
}