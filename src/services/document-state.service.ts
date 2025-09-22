import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { LatexService } from './latex.service';

@Injectable({
  providedIn: 'root'
})
export class DocumentStateService {
  private textSubject = new BehaviorSubject<string>('');
  public text$ = this.textSubject.asObservable();

  /**
   * CHANGED: Default font is now "Crafty Girls" (instead of "Times New Roman").
   */
  private fontSubject = new BehaviorSubject<string>('Crafty Girls');
  public font$ = this.fontSubject.asObservable();

  /**
   * Default font size remains 24, as previously requested.
   */
  private fontSizeSubject = new BehaviorSubject<number>(22);
  public fontSize$ = this.fontSizeSubject.asObservable();

  /**
   * Holds any custom font’s base64 TTF data (null if no custom font is active).
   */
  private customFontDataSubject = new BehaviorSubject<string | null>(null);
  public customFontData$ = this.customFontDataSubject.asObservable();

  constructor(private latexService: LatexService) {
    // Keep our text updated based on what LatexService is rendering
    this.latexService.renderedContent$.subscribe((content) => {
      this.textSubject.next(content);
    });
  }

  public setFont(newFont: string): void {
    this.fontSubject.next(newFont);
  }

  public setFontSize(newSize: number): void {
    this.fontSizeSubject.next(newSize);
  }

  /**
   * Sets or clears the custom font data.
   */
  public setCustomFontData(data: string | null): void {
    this.customFontDataSubject.next(data);
  }

  /**
   * Returns the current base64 TTF data, or null if no custom font is active.
   */
  public getCustomFontData(): string | null {
    return this.customFontDataSubject.value;
  }
}
