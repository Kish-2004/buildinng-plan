import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TownLawPlanComponent } from './town-law-plan.component';

describe('TownLawPlanComponent', () => {
  let component: TownLawPlanComponent;
  let fixture: ComponentFixture<TownLawPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TownLawPlanComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TownLawPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
