// src\split-view\split-view.component.ts
// Fixed TS2307 paths. Removed unused RouterLink. Errors resolved.

import { Component } from '@angular/core';
import { EditorComponent } from '../editor/editor/editor.component'; // TS2307 fix. Error resolved.
import { PreviewComponent } from '../preview/preview/preview.component'; // TS2307 fix. Error resolved.

@Component({
  selector: 'app-split-view',
  standalone: true,
  imports: [
    // Removed RouterLink. Warning resolved.
    EditorComponent,
    PreviewComponent
  ],
  templateUrl: './split-view.component.html',
  styleUrls: ['./split-view.component.css'],
})
export class SplitViewComponent {
  currentView: 'split' | 'edit' | 'preview' = 'split';

  changeView(view: 'split' | 'edit' | 'preview') {
    this.currentView = view;
  }
}
