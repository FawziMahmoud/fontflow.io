/* Path: src/preview/pages/pdf-panel/pdf-panel.component.ts */
/* FINAL VERSION - Already subscribes to fontSize$. Updated the initial currentFontName. */

import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  Input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { DocumentStateService } from '../../../services/document-state.service';
import { PageComponent } from '../page.component';

@Component({
  selector: 'app-pdf-panel',
  standalone: true,
  imports: [CommonModule, PageComponent],
  templateUrl: './pdf-panel.component.html',
  styleUrls: ['./pdf-panel.component.css']
})
export class PdfPanelComponent implements OnInit, OnDestroy {
  @ViewChild('pdfPanelContainer', { static: false })
  pdfPanelContainer!: ElementRef<HTMLDivElement>;

  @Input() pages: string[] = [];

  /**
   * CHANGED: Initialize this to "Crafty Girls" to match DocumentStateService.
   */
  currentFontName = 'Crafty Girls';
  currentFontSize = 24;

  private fontSub!: Subscription;
  private fontSizeSub!: Subscription;

  constructor(private documentStateService: DocumentStateService) {}

  ngOnInit(): void {
    // Subscribe to the global font, which may later be set to something else
    this.fontSub = this.documentStateService.font$.subscribe((newFont) => {
      this.currentFontName = newFont;
    });

    // Subscribe to the global fontSize as well
    this.fontSizeSub = this.documentStateService.fontSize$.subscribe((newSize) => {
      this.currentFontSize = newSize;
    });
  }

  ngOnDestroy(): void {
    if (this.fontSub) this.fontSub.unsubscribe();
    if (this.fontSizeSub) this.fontSizeSub.unsubscribe();
  }
}
