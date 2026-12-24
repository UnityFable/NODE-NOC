import { CronJob } from 'cron';

export type CronTime = string | Date;
export type OnTick = () => void;

export class CronService {
  constructor() { }

  public static createJob(cronTime: CronTime, onTick: OnTick): CronJob {
    const job = CronJob.from({
      cronTime,
      onTick,
      // start: true,
    });

    return job;
  }
}