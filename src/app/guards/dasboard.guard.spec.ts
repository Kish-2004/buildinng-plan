import { TestBed } from '@angular/core/testing';

import { DasboardGuard } from './dasboard.guard';

describe('DasboardGuard', () => {
  let guard: DasboardGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(DasboardGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
