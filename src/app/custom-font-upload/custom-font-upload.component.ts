import { Component, Inject, ElementRef, OnInit, OnDestroy } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { DocumentStateService } from '../../services/document-state.service';
import { fromEvent, Subscription } from 'rxjs';

@Component({
  selector: 'app-custom-font-upload',
  templateUrl: './custom-font-upload.component.html',
  styleUrls: ['./custom-font-upload.component.css']
})
export class CustomFontUploadComponent implements OnInit, OnDestroy {
  fileSelected: File | null = null;
  buttonLabel = 'Add Custom Font';
  buttonState: 'initial' | 'selected' | 'applied' = 'initial';

  private mouseMoveSubscription: Subscription;
  private fontSubscription: Subscription | null = null;

  constructor(
    @Inject(DOCUMENT) public document: Document,
    private elementRef: ElementRef,
    private documentStateService: DocumentStateService
  ) {
    // Animate the button background on mousemove
    this.mouseMoveSubscription = fromEvent(document, 'mousemove').subscribe((e: Event) => {
      const mouseEvent = e as MouseEvent;
      const button = this.elementRef.nativeElement.querySelector('.font-button');
      if (button) {
        const rect = button.getBoundingClientRect();
        const x = ((mouseEvent.clientX - rect.left) / rect.width) * 100;
        const y = ((mouseEvent.clientY - rect.top) / rect.height) * 100;
        button.style.setProperty('--x', `${x}%`);
        button.style.setProperty('--y', `${y}%`);
      }
    });
  }

  ngOnInit(): void {
    /**
     * If the user switches to a non-custom font, revert the button to a neutral style:
     * - If a file is still selected, show "Apply Custom Font".
     * - Otherwise, show "Add Custom Font".
     * - In both cases, remove any 'applied' styling so we go back to the breathing animation.
     */
    this.fontSubscription = this.documentStateService.font$.subscribe((activeFont) => {
      if (!activeFont.startsWith('CustomFont_')) {
        // User switched to a non-custom font
        this.removeAppliedStyling();
        if (this.fileSelected) {
          this.buttonLabel = 'Apply Custom Font';
          this.buttonState = 'selected';
        } else {
          this.buttonLabel = 'Add Custom Font';
          this.buttonState = 'initial';
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.mouseMoveSubscription.unsubscribe();
    if (this.fontSubscription) {
      this.fontSubscription.unsubscribe();
    }
  }

  openFileDialog(): void {
    this.document.getElementById('fontFileInput')?.click();
  }

  onFileSelected(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.fileSelected = target.files[0];
      this.buttonLabel = 'Apply Custom Font';
      this.buttonState = 'selected';
      this.animateTransition();
    }
  }

  onButtonClick(): void {
    if (!this.fileSelected) {
      this.openFileDialog();
    } else {
      this.applyCustomFont();
    }
  }

  private animateTransition(): void {
    const button = this.elementRef.nativeElement.querySelector('.font-button');
    if (button) {
      button.style.transform = 'scale(0.98)';
      setTimeout(() => {
        button.style.transform = 'scale(1)';
      }, 150);
    }
  }

  /**
   * Removes the 'applied' styling so the button no longer appears green or stuck
   * in the final success animation state.
   */
  private removeAppliedStyling(): void {
    const button = this.elementRef.nativeElement.querySelector('.font-button');
    if (button) {
      // Reset any leftover animation
      button.style.animation = '';
      button.style.backgroundColor = '';
      button.style.borderColor = '';
      button.style.boxShadow = '';
    }
  }

  private applyCustomFont(): void {
    if (this.fileSelected) {
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        const fontDataUrl = e.target?.result as string;
        const fontFamily = 'CustomFont_' + Date.now();

        // Insert a <style> block with our custom @font-face
        const styleEl = this.document.createElement('style');
        styleEl.innerHTML = `
          @font-face {
            font-family: '${fontFamily}';
            src: url(${fontDataUrl});
          }
        `;
        this.document.head.appendChild(styleEl);

        // Update global state with this new font
        this.documentStateService.setFont(fontFamily);
        this.documentStateService.setCustomFontData(fontDataUrl);

        // Switch the button to "applied" and green
        this.buttonLabel = 'Custom Font Applied';
        this.buttonState = 'applied';

        // After success animation, keep the green look, unless user picks a new font
        const button = this.elementRef.nativeElement.querySelector('.font-button');
        button.addEventListener(
          'animationend',
          () => {
            button.style.animation = 'none';
            button.style.backgroundColor = 'rgba(34, 197, 94, 0.15)';
            button.style.borderColor = 'rgba(34, 197, 94, 0.3)';
            button.style.boxShadow = '0 0 10px 0 rgba(34, 197, 94, 0.2)';
          },
          { once: true }
        );

        this.animateTransition();
      };
      reader.readAsDataURL(this.fileSelected);
    }
  }
}
