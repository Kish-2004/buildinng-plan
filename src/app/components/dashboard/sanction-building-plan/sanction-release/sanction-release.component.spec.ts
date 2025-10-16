import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SanctionReleaseComponent } from './sanction-release.component';

describe('SanctionReleaseComponent', () => {
  let component: SanctionReleaseComponent;
  let fixture: ComponentFixture<SanctionReleaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SanctionReleaseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SanctionReleaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
