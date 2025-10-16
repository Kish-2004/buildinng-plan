import { TestBed } from '@angular/core/testing';

import { BuildingPlanService } from './building-plan.service';

describe('BuildingPlanService', () => {
  let service: BuildingPlanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildingPlanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
