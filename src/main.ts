import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { ConfigService } from './app/services/config-service';

ConfigService.set('api', 'https://angular-in-action-portfolio.firebaseio.com/stocks.json');
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
