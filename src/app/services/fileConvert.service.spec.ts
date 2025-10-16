/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { FileConvertService } from './fileConvert.service';

describe('Service: FileConvert', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FileConvertService]
    });
  });

  it('should ...', inject([FileConvertService], (service: FileConvertService) => {
    expect(service).toBeTruthy();
  }));
});
