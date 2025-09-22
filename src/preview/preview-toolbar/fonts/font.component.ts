import { Component, OnInit, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { GOOGLE_HANDWRITING_FONTS } from './font-style';
import { DocumentStateService } from '../../../services/document-state.service';

@Component({
  selector: 'app-font',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './font.component.html',
  styleUrls: ['./font.component.css']
})
export class FontComponent implements OnInit {
  @Output() fontChange = new EventEmitter<string>();

  fonts = GOOGLE_HANDWRITING_FONTS;
  selectedFont = this.fonts[0];
  isOpen = false;

  constructor(private documentStateService: DocumentStateService) {}

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event): void {
    if (!(event.target as HTMLElement).closest('.font-dropdown')) {
      this.isOpen = false;
    }
  }

  ngOnInit(): void {
    this.loadFonts();
  }

  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }

  selectFont(font: typeof GOOGLE_HANDWRITING_FONTS[0]): void {
    this.selectedFont = font;
    this.isOpen = false;

    // Clear any custom font data to ensure we revert from custom to a Google Font
    this.documentStateService.setCustomFontData(null);
    // Also set the new Google font globally
    this.documentStateService.setFont(font.name);

    // Notify other listeners (if any)
    this.fontChange.emit(font.name);
  }

  private loadFonts(): void {
    const linkId = 'google-fonts-preload';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = `https://fonts.googleapis.com/css2?family=${this.fonts
        .map((f) => f.name.replace(/\s+/g, '+'))
        .join('&family=')}&display=swap`;
      document.head.appendChild(link);
    }
  }
}
