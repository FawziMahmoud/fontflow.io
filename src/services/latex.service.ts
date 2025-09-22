// Removed backend call; solution integrated.
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LatexService {
  /**
   * The subject that holds our "rendered" content.
   */
  private renderedContentSource = new BehaviorSubject<string>('');
  public renderedContent$ = this.renderedContentSource.asObservable();

  // New subject for raw content to preserve text between views
  private rawContentSubject = new BehaviorSubject<string>('');
  public rawContent$ = this.rawContentSubject.asObservable();

  public getRawContent(): string {
    return this.rawContentSubject.value;
  }

  /**
   * Call this method whenever the user’s text changes.
   * Formerly posted content to backend. Now directly updates rendered content.
   */
  public async updateLatexContent(content: string): Promise<void> {
    if (this.rawContentSubject.value !== content) {
      this.rawContentSubject.next(content);
    }
    // Directly set rendered content (no backend call)
    this.renderedContentSource.next(content);
  }
}
