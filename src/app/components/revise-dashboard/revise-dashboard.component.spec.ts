import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviseDashboardComponent } from './revise-dashboard.component';

describe('ReviseDashboardComponent', () => {
  let component: ReviseDashboardComponent;
  let fixture: ComponentFixture<ReviseDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReviseDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviseDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
