import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanReleasePopupComponent } from './plan-release-popup.component';

describe('PlanReleasePopupComponent', () => {
  let component: PlanReleasePopupComponent;
  let fixture: ComponentFixture<PlanReleasePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlanReleasePopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlanReleasePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
