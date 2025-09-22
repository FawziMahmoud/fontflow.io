// app.component.ts
// Correct import from the new cookie-consent.component.ts
import { Component, NgModule } from '@angular/core';
import { HomePageComponent } from '../home-page/home-page.component';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Layout, FileText, Eye } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { CookieConsentComponent } from './cookie-consent/cookie-consent.component'; // <-- Now correct

@NgModule({
  imports: [
    LucideAngularModule.pick({
      Layout,
      FileText,
      Eye
    })
  ],
  exports: [
    LucideAngularModule
  ]
})
class MyLucideIconsModule {}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HomePageComponent,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MyLucideIconsModule,
    CookieConsentComponent // <-- The actual component
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'document-editor';
}
