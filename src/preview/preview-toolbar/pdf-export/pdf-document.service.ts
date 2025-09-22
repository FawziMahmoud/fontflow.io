import { Injectable } from '@angular/core';
import { DocumentStateService } from '../../../services/document-state.service';

@Injectable({
  providedIn: 'root'
})
export class PdfDocumentService {
  private currentFont = 'Times New Roman';

  constructor(private documentStateService: DocumentStateService) {
    this.documentStateService.font$.subscribe((font: string) => {
      this.currentFont = font;
    });
  }

  public printPreviewPages(): void {
    const pageElements = document.querySelectorAll('.pdf-page');
    if (!pageElements.length) {
      console.warn('No .pdf-page elements found to print.');
      return;
    }

    const printWindow = window.open('', '_blank', 'width=800,height=600');
    if (!printWindow) {
      console.error('Popup blocked or failed to open.');
      return;
    }

    // Check for any custom TTF data
    const customFontData = this.documentStateService.getCustomFontData();
    const isCustomFont = !!customFontData;
    const fontFamily = this.currentFont.trim();
    const encodedFont = encodeURIComponent(fontFamily);

    // Common KaTeX references that are always needed
    const katexLinks = `
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
      <script src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>
      <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js"></script>
    `;

    // Decide how to incorporate the font into the <head>
    let headContent = '';
    if (isCustomFont) {
      // Embed the user’s uploaded TTF as a data URL
      headContent = `
        <style>
          @font-face {
            font-family: '${fontFamily}';
            src: url(${customFontData});
          }
          body {
            margin: 0;
            padding: 0;
            font-family: '${fontFamily}', sans-serif;
          }
          .pdf-page {
            width: 8.27in;
            height: 11.69in;
            margin: 0 auto;
            padding: 0.5in;
            box-sizing: border-box;
            background: #fff;
            white-space: pre-wrap;
            font-family: '${fontFamily}', sans-serif;
          }
          .katex {
            font-family: inherit !important;
          }
          .katex .mathdefault, .katex .mathnormal {
            font-family: inherit !important;
          }
        </style>
      `;
    } else {
      // Use a Google font link if no custom TTF is set
      headContent = `
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodedFont}&display=swap">
        <style>
          body {
            margin: 0;
            padding: 0;
            font-family: '${fontFamily}', sans-serif;
          }
          .pdf-page {
            width: 8.27in;
            height: 11.69in;
            margin: 0 auto;
            padding: 0.5in;
            box-sizing: border-box;
            background: #fff;
            white-space: pre-wrap;
            font-family: '${fontFamily}', sans-serif;
          }
          .katex {
            font-family: inherit !important;
          }
          .katex .mathdefault, .katex .mathnormal {
            font-family: inherit !important;
          }
        </style>
      `;
    }

    // Write the print window HTML
    printWindow.document.write(`
      <html>
        <head>
          <title>Preview Print</title>
          ${katexLinks}
          ${headContent}
        </head>
        <body>
    `);

    // Insert each .pdf-page’s outerHTML
    pageElements.forEach((pageEl) => {
      printWindow.document.write(pageEl.outerHTML);
    });

    // Final script to re-render any math
    printWindow.document.write(`
          <script>
            document.addEventListener('DOMContentLoaded', function() {
              renderMathInElement(document.body, {
                delimiters: [
                  { left: '\\\\[', right: '\\\\]', display: true },
                  { left: '\\\\(', right: '\\\\)', display: false },
                  { left: '$$',   right: '$$',   display: true },
                  { left: '$',    right: '$',    display: false }
                ],
                throwOnError: false,
                trust: true,
                strict: false,
                output: 'html'
              });
            });
          </script>
        </body>
      </html>
    `);

    // Finish up and prompt the print dialog
    printWindow.document.close();
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 250);
  }
}
