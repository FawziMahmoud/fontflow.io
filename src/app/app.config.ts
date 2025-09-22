// Added ngx-markdown import. Successfully integrated.
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { importProvidersFrom } from '@angular/core';
import { LucideAngularModule, Download } from 'lucide-angular';
import { HttpClientModule } from '@angular/common/http';
import { MarkdownModule } from 'ngx-markdown';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    importProvidersFrom(
      LucideAngularModule.pick({ Download }),
      HttpClientModule,
      MarkdownModule.forRoot() // <-- New approach with ngx-markdown
    )
  ]
};
