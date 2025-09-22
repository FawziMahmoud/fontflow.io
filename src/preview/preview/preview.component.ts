// Fix missing preview refresh after route change integrated
import {
  Component,
  OnInit,
  AfterViewChecked,
  ElementRef,
  ViewChild,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LatexService } from '../../services/latex.service';
import { PagingService } from '../pages/services/paging.service';
import { PreviewToolbarComponent } from '../preview-toolbar/toolbar.component';
import { DocumentStateService } from '../../services/document-state.service';
import { PdfPanelComponent } from '../pages/pdf-panel/pdf-panel.component';

declare function renderMathInElement(element: HTMLElement, options?: any): void;

@Component({
  selector: 'app-preview',
  standalone: true,
  imports: [CommonModule, PreviewToolbarComponent, PdfPanelComponent],
  templateUrl: './preview.component.html',
  styleUrls: ['./preview.component.css']
})
export class PreviewComponent implements OnInit, AfterViewChecked {
  pages: string[] = [];
  selectedFont = 'Times New Roman';
  private currentContent = '';
  private needsRerender = false;

  @ViewChild('previewContainer') previewContainer!: ElementRef<HTMLElement>;

  constructor(
    private latexService: LatexService,
    private pagingService: PagingService,
    private documentStateService: DocumentStateService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.latexService.renderedContent$.subscribe((content) => {
      this.currentContent = content;
      this.updatePages(content);
      this.cd.detectChanges(); // Fix missing preview refresh
    });

    this.documentStateService.fontSize$.subscribe(() => {
      this.updatePages(this.currentContent);
      this.cd.detectChanges(); // Fix missing preview refresh
    });
  }

  ngAfterViewChecked(): void {
    if (this.needsRerender && this.previewContainer?.nativeElement) {
      this.renderMathContent();
      this.needsRerender = false;
    }
  }

  onFontSelected(fontName: string): void {
    this.selectedFont = fontName;
    this.documentStateService.setFont(fontName);
    this.needsRerender = true;
    this.cd.detectChanges(); // Fix missing preview refresh
  }

  private updatePages(content: string): void {
    this.pagingService.updatePages(content);
    this.pages = this.pagingService.getPages();
    this.needsRerender = true;
  }

  private renderMathContent(): void {
    const container = this.previewContainer.nativeElement;
    renderMathInElement(container, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      trust: true,
      strict: false,
      output: 'html'
    });
  }
}
