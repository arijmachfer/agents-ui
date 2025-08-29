import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig as config } from './app/app.config';

bootstrapApplication(App, config).catch(err => console.error(err));
