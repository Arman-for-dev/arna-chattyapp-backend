import express, { Express } from 'express';
import { ArnaChattyServer } from '@root/setupServer';
import databaseConnection from '@root/setupDatabase';
import { config } from './config';

class Application {
  public initialize(): void {
    this.loadConfig();
    databaseConnection();
    const app: Express = express();

    const server: ArnaChattyServer = new ArnaChattyServer(app);
    server.start();
  }

  private loadConfig(): void {
    config.validateConfig();
    config.cloudinaryConfig();
  }
}

const application: Application = new Application();
application.initialize();
