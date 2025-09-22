
import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent implements OnChanges {
  @Input() pageContent: string = '';
  @Input() fontName: string = '';
  @Input() fontSize: number = 14;
  sanitizedPageContent: SafeHtml = '';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(): void {
    this.sanitizedPageContent = this.sanitizer.bypassSecurityTrustHtml(this.pageContent);
  }
}
