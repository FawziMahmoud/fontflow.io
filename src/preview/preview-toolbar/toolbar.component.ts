// src/preview/preview-toolbar/toolbar.component.ts
// Fixed import path for CustomFontUploadComponent
import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontComponent } from './fonts/font.component';
import { PdfButtonComponent } from './pdf-export/pdf-button/pdf-button.component';
import { CustomFontUploadComponent } from '../../app/custom-font-upload/custom-font-upload.component';

@Component({
  selector: 'app-preview-toolbar',
  standalone: true,
  imports: [CommonModule, FontComponent, PdfButtonComponent, CustomFontUploadComponent],
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.css']
})
export class PreviewToolbarComponent {
  @Output() fontSelected = new EventEmitter<string>();

  onFontChanged(fontName: string): void {
    this.fontSelected.emit(fontName);
  }
}
