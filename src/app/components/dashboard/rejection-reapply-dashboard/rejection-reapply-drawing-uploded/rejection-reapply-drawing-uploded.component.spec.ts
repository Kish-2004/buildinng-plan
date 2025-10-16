import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectionReapplyDrawingUplodedComponent } from './rejection-reapply-drawing-uploded.component';

describe('RejectionReapplyDrawingUplodedComponent', () => {
  let component: RejectionReapplyDrawingUplodedComponent;
  let fixture: ComponentFixture<RejectionReapplyDrawingUplodedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectionReapplyDrawingUplodedComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejectionReapplyDrawingUplodedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
