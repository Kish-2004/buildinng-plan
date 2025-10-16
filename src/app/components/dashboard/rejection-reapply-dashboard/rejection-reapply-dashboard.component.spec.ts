import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectionReapplyDashboardComponent } from './rejection-reapply-dashboard.component';

describe('RejectionReapplyDashboardComponent', () => {
  let component: RejectionReapplyDashboardComponent;
  let fixture: ComponentFixture<RejectionReapplyDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectionReapplyDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejectionReapplyDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
