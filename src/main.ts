import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, {
  providers: [
    ...appConfig,  // Incluye los providers correctamente
  ],
}).catch((err) => console.error(err));
