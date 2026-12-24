import { CheckService } from '../domain/use-cases/checks/check-service.ts';
import { FileSystemDataSource } from '../infraestructure/datasources/file-system.datasource.ts';
import { LogRepositoryImpl } from '../infraestructure/repositories/log-impl.repository.ts';
import { CronService } from './cron/cron-service.ts';

const fsRepository = new LogRepositoryImpl(new FileSystemDataSource());

export class ServerApp {
  constructor() { }

  public static start() {
    console.log('Server Started...');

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