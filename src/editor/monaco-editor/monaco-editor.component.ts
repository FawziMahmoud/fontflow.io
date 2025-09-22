import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as monaco from 'monaco-editor';
import { Subscription } from 'rxjs';
import { LatexService } from '../../services/latex.service';
import { DocumentStateService } from '../../services/document-state.service';
import { HttpClient } from '@angular/common/http'; // This addresses default text from external file.

@Component({
  selector: 'app-monaco-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './monaco-editor.component.html',
  styleUrls: ['./monaco-editor.component.css']
})
export class MonacoEditorComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('editorContainer', { static: true }) editorContainer!: ElementRef;
  private editor: monaco.editor.IStandaloneCodeEditor | null = null;
  private contentSub!: Subscription;
  private fontSizeSub?: Subscription;
  private exampleLoaded = false;

  constructor(
    private latexService: LatexService,
    private documentStateService: DocumentStateService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.contentSub = this.latexService.rawContent$.subscribe((content) => {
      if (this.editor && this.editor.getValue() !== content) {
        this.editor.setValue(content);
      }
    });

    this.fontSizeSub = this.documentStateService.fontSize$.subscribe((size) => {
      if (this.editor) {
        this.editor.updateOptions({ fontSize: size });
      }
    });

    this.loadDefaultExampleIfEmpty();
  }

  ngAfterViewInit(): void {
    this.initMonaco();
  }

  private initMonaco(): void {
    if (!this.editorContainer) {
      throw new Error('Editor container not found');
    }

    monaco.editor.defineTheme('myDarkTheme', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#00000000',
        'editor.foreground': '#ffffff'
      }
    });

    const initialValue = this.latexService.getRawContent();

    this.editor = monaco.editor.create(this.editorContainer.nativeElement, {
      value: initialValue,
      language: 'plaintext',
      theme: 'myDarkTheme',
      automaticLayout: true,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      /**
       * CHANGED: Default fontSize set to 24 instead of 14.
       */
      fontSize: 22,
      lineNumbers: 'off',
      wordWrap: 'on',
      wrappingIndent: 'same'
    });

    this.editor.onDidChangeModelContent(() => {
      if (this.editor) {
        const content = this.editor.getValue();
        this.latexService.updateLatexContent(content);
      }
    });

    this.editor.focus();
  }

  private loadDefaultExampleIfEmpty(): void {
    const currentRaw = this.latexService.getRawContent().trim();
    if (!currentRaw) {
      this.http
        .get('assets/monaco/example.txt', { responseType: 'text' })
        .subscribe((txt) => {
          this.latexService.updateLatexContent(txt);
          this.exampleLoaded = true;
        });
    }
  }

  getCurrentContent(): string {
    return this.editor ? this.editor.getValue() : '';
  }

  ngOnDestroy(): void {
    if (this.editor) {
      this.editor.dispose();
    }
    if (this.contentSub) {
      this.contentSub.unsubscribe();
    }
    if (this.fontSizeSub) {
      this.fontSizeSub.unsubscribe();
    }
  }
}
