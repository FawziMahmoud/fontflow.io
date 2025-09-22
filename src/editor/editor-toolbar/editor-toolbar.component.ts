import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontSizeToolbarComponent } from './font-size/font-size-toolbar.component';

@Component({
  selector: 'app-editor-toolbar',
  standalone: true,
  imports: [CommonModule, FontSizeToolbarComponent],
  templateUrl: './editor-toolbar.component.html',
  styleUrls: ['./editor-toolbar.component.css'],
})
export class EditorToolbarComponent {
  // Additional toolbar features can be added here in separate subcomponents.
}
