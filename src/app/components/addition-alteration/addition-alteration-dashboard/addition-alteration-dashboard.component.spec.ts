import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionAlterationDashboardComponent } from './addition-alteration-dashboard.component';

describe('AdditionAlterationDashboardComponent', () => {
  let component: AdditionAlterationDashboardComponent;
  let fixture: ComponentFixture<AdditionAlterationDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdditionAlterationDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditionAlterationDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
