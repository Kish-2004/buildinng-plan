import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralBuildingPlan2Component } from './saral-building-plan2.component';

describe('SaralBuildingPlan2Component', () => {
  let component: SaralBuildingPlan2Component;
  let fixture: ComponentFixture<SaralBuildingPlan2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralBuildingPlan2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralBuildingPlan2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
