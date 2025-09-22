// New approach with ngx-markdown. Successfully integrated.
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarkdownModule } from 'ngx-markdown';

@Component({
  selector: 'app-cookie-policy-page',
  standalone: true,
  imports: [CommonModule, MarkdownModule],
  templateUrl: './cookie-policy-page.component.html',
  styleUrls: ['./cookie-policy-page.component.css']
})
export class CookiePolicyPageComponent {
  markdownPath = '/assets/policies/cookie-policy.md';
}
