// Fix: Added CommonModule to support *ngIf.
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cookie-consent',
  standalone: true,
  imports: [CommonModule], // <-- Required for *ngIf
  templateUrl: './cookie-consent.component.html',
  styleUrls: ['./cookie-consent.component.css']
})
export class CookieConsentComponent implements OnInit {
  isVisible = true;

  ngOnInit(): void {
    // Checks cookie; sets banner visibility. Successfully integrated.
    const cookies = document.cookie.split(';');
    const userConsentCookie = cookies.find((c) => c.trim().startsWith('userConsent='));
    if (userConsentCookie) {
      this.isVisible = false;
    }
  }

  acceptCookies(): void {
    this.isVisible = false;
    document.cookie = 'userConsent=true; path=/; max-age=31536000';
  }
}
