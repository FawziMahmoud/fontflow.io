// Path: src/preview/pages/services/paging-measurement.service.ts
/* Fix bottom margin overflow - integrated. */

import { Injectable, OnDestroy } from '@angular/core';
import { DocumentStateService } from '../../../services/document-state.service';

@Injectable({
  providedIn: 'root'
})
export class PagingMeasurementService implements OnDestroy {
  private contentContainer: HTMLDivElement | null = null;
  private currentFont = 'Times New Roman';
  private currentFontSize = 14;

  readonly PAGE_WIDTH_IN = 8.27;
  readonly PAGE_HEIGHT_IN = 11.69;
  readonly PAGE_MARGIN_IN = 0.5;
  readonly DPI = 96;

  readonly PAGE_WIDTH_PX = this.PAGE_WIDTH_IN * this.DPI;
  readonly PAGE_HEIGHT_PX = this.PAGE_HEIGHT_IN * this.DPI;
  readonly PAGE_MARGIN_PX = this.PAGE_MARGIN_IN * this.DPI;

  constructor(private documentStateService: DocumentStateService) {
    this.documentStateService.font$.subscribe((font) => {
      this.currentFont = font;
      this.updateContainerStyles();
    });

    this.documentStateService.fontSize$.subscribe((size) => {
      this.currentFontSize = size;
      this.updateContainerStyles();
    });

    this.createMeasurementContainer();
  }

  private createMeasurementContainer(): void {
    if (this.contentContainer) {
      document.body.removeChild(this.contentContainer);
    }

    this.contentContainer = document.createElement('div');
    this.contentContainer.style.position = 'fixed';
    this.contentContainer.style.top = '-99999px';
    this.contentContainer.style.left = '-99999px';
    this.contentContainer.style.visibility = 'hidden';
    this.contentContainer.style.whiteSpace = 'pre-wrap';
    this.contentContainer.style.width = `${this.PAGE_WIDTH_IN}in`;
    this.contentContainer.style.padding = `${this.PAGE_MARGIN_IN}in`;
    this.contentContainer.style.boxSizing = 'border-box';
    this.contentContainer.style.lineHeight = '1.5';
    this.contentContainer.style.overflowWrap = 'break-word';
    this.contentContainer.style.wordBreak = 'break-all';

    this.updateContainerStyles();
    document.body.appendChild(this.contentContainer);
  }

  private updateContainerStyles(): void {
    if (!this.contentContainer) return;
    this.contentContainer.style.fontFamily = this.currentFont;
    this.contentContainer.style.fontSize = `${this.currentFontSize}px`;
  }

  measureCharacterPosition(htmlContent: string): { height: number; width: number } {
    if (!this.contentContainer) {
      return { height: 0, width: 0 };
    }
    this.contentContainer.innerHTML = htmlContent;
    return {
      height: this.contentContainer.offsetHeight,
      width: this.contentContainer.offsetWidth
    };
  }

  // Fix ensures text moves to next page if content exceeds boundary
  isAtBottomMargin(height: number): boolean {
    return height > this.PAGE_HEIGHT_PX - 2 * this.PAGE_MARGIN_PX;
  }

  getTopMargin(): number {
    return this.PAGE_MARGIN_PX;
  }

  getBottomMargin(): number {
    return this.PAGE_HEIGHT_PX - this.PAGE_MARGIN_PX;
  }

  ngOnDestroy(): void {
    if (this.contentContainer) {
      document.body.removeChild(this.contentContainer);
      this.contentContainer = null;
    }
  }
}
