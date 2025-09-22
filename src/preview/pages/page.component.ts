// Remove border. Successfully integrated.
import {
  Component,
  Input,
  OnChanges,
  ChangeDetectionStrategy,
  ElementRef,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Default,
  template: `
    <div
      #pageContainer
      class="page-container pdf-page"
      [innerHTML]="sanitizedPageContent"
      [style.fontSize.px]="fontSize"
      [style.fontFamily]="fontName"
      style="min-height: 11.69in; max-height: 11.69in; overflow: hidden;"
    ></div>
  `,
  styles: [`
    /* Remove page border. */
    :host {
      display: block;
    }
    .page-container {
      width: 8.27in;
      margin: 0 auto;
      padding: 0.5in;
      box-sizing: border-box;
      background: #fff;
      white-space: pre-wrap;
      overflow-wrap: break-word;
      word-wrap: break-word;
      word-break: break-all;
      line-height: 1.5;
    }
  `]
})
export class PageComponent implements OnChanges {
  @Input() pageContent: string = '';
  @Input() fontName: string = '';
  @Input() fontSize: number = 14;

  sanitizedPageContent: SafeHtml = '';

  constructor(
    private sanitizer: DomSanitizer,
    private elementRef: ElementRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['pageContent']) {
      this.sanitizedPageContent = this.sanitizer.bypassSecurityTrustHtml(this.pageContent);
    }

    if (changes['fontSize'] || changes['fontName']) {
      requestAnimationFrame(() => {
        const container = this.elementRef.nativeElement.querySelector('.page-container');
        if (container) {
          container.style.fontSize = `${this.fontSize}px`;
          container.style.fontFamily = this.fontName;
        }
      });
    }
  }
}
