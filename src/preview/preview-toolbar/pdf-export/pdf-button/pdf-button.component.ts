// src/preview/preview-toolbar/pdf-export/pdf-button/pdf-button.component.ts
import { Component } from '@angular/core';
import { PdfDocumentService } from '../pdf-document.service';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular'; // Fixed import for Lucide icons

@Component({
  selector: 'app-pdf-button',
  standalone: true,
  imports: [CommonModule, LucideAngularModule], // Fixed imports array
  templateUrl: './pdf-button.component.html',
  styleUrls: ['./pdf-button.component.css']
})
export class PdfButtonComponent {
  constructor(private pdfDocService: PdfDocumentService) {}

  onPdfClick(): void {
    this.pdfDocService.printPreviewPages();
  }
}
