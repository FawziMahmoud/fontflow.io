
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cookie-consent',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cookie-consent.component.html',
  styleUrls: ['./cookie-consent.component.css']
})
export class CookieConsentComponent implements OnInit {
  isVisible = true;
  userChoice: 'acceptedAll' | 'essentialsOnly' | null = null;

  ngOnInit(): void {
    const cookies = document.cookie.split(';');
    const userConsentCookie = cookies.find((c) => c.trim().startsWith('userConsent='));
    if (userConsentCookie) {
      const value = userConsentCookie.trim().split('=')[1];
      if (value === 'acceptedAll' || value === 'essentialsOnly') {
        this.userChoice = value as 'acceptedAll' | 'essentialsOnly';
        this.isVisible = false;
      }
    }
  }

  acceptAllCookies(): void {
    this.isVisible = false;
    this.userChoice = 'acceptedAll';
    document.cookie = 'userConsent=acceptedAll; path=/; max-age=31536000';
  }

  acceptEssentialsOnly(): void {
    this.isVisible = false;
    this.userChoice = 'essentialsOnly';
    document.cookie = 'userConsent=essentialsOnly; path=/; max-age=31536000';
  }

  openCookiePolicy(): void {
    // Updated to open our new themed route
    window.open('/cookie-policy', '_blank');
  }
}
