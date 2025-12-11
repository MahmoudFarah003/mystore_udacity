import { BootstrapContext } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { config } from './app/app.config.server';
import { bootstrapApplication } from '@angular/platform-browser';

import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
const bootstrap = (context: BootstrapContext) =>
  bootstrapApplication(AppComponent, config, context);
export default bootstrap;



bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
});
