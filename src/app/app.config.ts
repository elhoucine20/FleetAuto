import { 
  ApplicationConfig, 
  provideBrowserGlobalErrorListeners 
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [  // definie les fonctionalites que angular peut fournit
    provideBrowserGlobalErrorListeners(), //Gestion des erreurs globales du navigateur
    provideRouter(routes),// Gestion de la navigation entre les pages
    provideHttpClient() // Permet d'effectuer des requetes HTTP
  ]
};
