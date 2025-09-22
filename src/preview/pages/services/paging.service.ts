// paging.service.ts
import { Injectable } from '@angular/core';
import { PagingSeparationService } from './paging-separation.service';

@Injectable({
  providedIn: 'root'
})
export class PagingService {
  constructor(private separationService: PagingSeparationService) {}

  updatePages(fullText: string): void {
    this.separationService.updatePages(fullText);
  }

  getPages(): string[] {
    return this.separationService.getPages();
  }
}
