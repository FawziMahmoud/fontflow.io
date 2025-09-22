// C:\Users\AI Hero\WebstormProjects\backup 142025\version1\src\editor\editor\editor.component.ts
/* Fix: Added EditorToolbarComponent import to fix out-of-scope error. */

import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonacoEditorComponent } from '../monaco-editor/monaco-editor.component';
import { EditorToolbarComponent } from '../editor-toolbar/editor-toolbar.component';
import { LatexService } from '../../services/latex.service';
import { DocumentStateService } from '../../services/document-state.service';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [
    CommonModule,
    MonacoEditorComponent,
    EditorToolbarComponent // <-- Import the toolbar component here
  ],
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.css'],
})
export class EditorComponent implements OnInit {
  @ViewChild(MonacoEditorComponent) monacoEditorCmp!: MonacoEditorComponent;

  constructor(
    private latexService: LatexService,
    private documentStateService: DocumentStateService
  ) {}

  ngOnInit(): void {
    // Log rendered content from backend (optional)
    this.latexService.renderedContent$.subscribe((rendered) => {
      console.log('Rendered from backend:', rendered);
    });

    // One-time cleanup of any leftover inline font-size spans
    this.latexService.rawContent$
      .pipe(take(1))
      .subscribe((content) => {
        const cleaned = content.replace(
          /<span style="font-size:\s*[^"]+">(.*?)<\/span>/gis,
          '$1'
        );
        if (cleaned !== content) {
          this.latexService.updateLatexContent(cleaned);
        }
      });
  }
}
