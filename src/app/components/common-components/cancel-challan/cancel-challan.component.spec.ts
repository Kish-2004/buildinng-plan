import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelChallanComponent } from './cancel-challan.component';

describe('CancelChallanComponent', () => {
  let component: CancelChallanComponent;
  let fixture: ComponentFixture<CancelChallanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CancelChallanComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelChallanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
