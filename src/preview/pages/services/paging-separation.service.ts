// src/preview/pages/services/paging-separation.service.ts
/* Fix bottom margin overflow - integrated. */

import { Injectable } from '@angular/core';
import { PagingMeasurementService } from './paging-measurement.service';
import { DocumentStateService } from '../../../services/document-state.service';

@Injectable({
  providedIn: 'root'
})
export class PagingSeparationService {
  private pages: string[] = [];
  private readonly NEWLINE_CHARS = ['\n', '\r\n'];

  constructor(
    private measurementService: PagingMeasurementService,
    private documentStateService: DocumentStateService
  ) {}

  updatePages(fullText: string): void {
    // Margin overflow error resolved
    this.pages = [];
    if (!fullText) return;

    let currentPage = '';
    const lines = this.splitIntoLines(fullText);

    for (const line of lines) {
      const testContent = currentPage + (currentPage ? '\n' : '') + line;
      const position = this.measurementService.measureCharacterPosition(testContent);

      if (this.measurementService.isAtBottomMargin(position.height)) {
        this.pages.push(currentPage);
        currentPage = line;
      } else {
        currentPage = testContent;
      }
    }

    if (currentPage) {
      this.pages.push(currentPage);
    }
  }

  private splitIntoLines(text: string): string[] {
    // Margin overflow error resolved
    let normalizedText = text;

    // Handle different line ending types
    for (const newlineChar of this.NEWLINE_CHARS) {
      if (text.includes(newlineChar)) {
        normalizedText = text.split(newlineChar).join('\n');
      }
    }

    return normalizedText.split('\n');
  }

  getPages(): string[] {
    return this.pages;
  }
}
