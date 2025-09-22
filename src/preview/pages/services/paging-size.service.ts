// paging-size.service.ts
import { Injectable } from '@angular/core';
import { PagingMeasurementService } from './paging-measurement.service';

@Injectable({
  providedIn: 'root'
})
export class PagingSizeService {
  constructor(private measurementService: PagingMeasurementService) {}

  get PAGE_WIDTH(): number {
    return this.measurementService.PAGE_WIDTH_PX;
  }

  get PAGE_HEIGHT(): number {
    return this.measurementService.PAGE_HEIGHT_PX;
  }
}
