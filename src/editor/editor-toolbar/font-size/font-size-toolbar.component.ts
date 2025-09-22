// font-size-toolbar.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { DocumentStateService } from '../../../services/document-state.service';

@Component({
  selector: 'app-font-size-toolbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './font-size-toolbar.component.html',
  styleUrls: ['./font-size-toolbar.component.css']
})
export class FontSizeToolbarComponent implements OnInit, OnDestroy {
  fontSize = 14;
  isAnimating = false;
  direction: 'left' | 'right' | null = null;
  private fontSizeSub?: Subscription;

  constructor(private documentStateService: DocumentStateService) {}

  ngOnInit(): void {
    this.fontSizeSub = this.documentStateService.fontSize$.subscribe((size) => {
      this.fontSize = size;
    });
  }

  increaseFontSize(): void {
    this.direction = 'right';
    this.isAnimating = true;
    const newSize = this.fontSize + 2;
    this.documentStateService.setFontSize(newSize);
    setTimeout(() => {
      this.isAnimating = false;
      this.direction = null;
    }, 300);
  }

  decreaseFontSize(): void {
    this.direction = 'left';
    this.isAnimating = true;
    const newSize = Math.max(6, this.fontSize - 2);
    this.documentStateService.setFontSize(newSize);
    setTimeout(() => {
      this.isAnimating = false;
      this.direction = null;
    }, 300);
  }

  ngOnDestroy(): void {
    if (this.fontSizeSub) {
      this.fontSizeSub.unsubscribe();
    }
  }
}
