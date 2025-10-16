import { TestBed } from '@angular/core/testing';

import { McdGuardGuard } from './mcd-guard.guard';

describe('McdGuardGuard', () => {
  let guard: McdGuardGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(McdGuardGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
