import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralBuildingPlanComponent } from './saral-building-plan.component';

describe('SaralBuildingPlanComponent', () => {
  let component: SaralBuildingPlanComponent;
  let fixture: ComponentFixture<SaralBuildingPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralBuildingPlanComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralBuildingPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
