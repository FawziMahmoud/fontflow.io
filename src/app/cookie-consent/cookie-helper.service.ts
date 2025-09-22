// cookie-helper.service.ts
// Addresses domain/path cookie issues. Successfully integrated.
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CookieHelperService {
  clearConsentCookie(): void {
    document.cookie = 'userConsent=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  }

  setConsentCookie(): void {
    document.cookie = 'userConsent=true; path=/; max-age=31536000; Secure; SameSite=Lax';
  }
}
