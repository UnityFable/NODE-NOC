import { LogEntity, LogSeverityLevel } from '../../entities/log.entity.ts';
import { LogRepository } from '../../repository/log.repository.ts';

export interface CheckServiceUseCase {
  execute: (url: string) => Promise<boolean>;
}

export type SuccessCallback = () => void | undefined;
export type ErrorCallback = (error: string) => void | undefined;

export class CheckService implements CheckServiceUseCase {
  constructor(
    private readonly logRepository: LogRepository,
    private readonly successCallback: SuccessCallback,
    private readonly errorCallback: ErrorCallback,
  ) { }

  async execute(url: string): Promise<boolean> {
    try {
      const req = await fetch(url);
      if (!req.ok) throw new Error(`Error on check service ${url}`);
      const log = new LogEntity(LogSeverityLevel.low, `Service ${url} working`);
      this.logRepository.saveLog(log)
      this.successCallback && this.successCallback();

      return true;
    } catch (error) {
      const log = new LogEntity(LogSeverityLevel.low, `${url}, ${error}`);
      this.logRepository.saveLog(log);
      this.errorCallback && this.errorCallback(`${error}`);
      return false;
    }
  }
}