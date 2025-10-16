import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlinthAppliedViewComponent } from './plinth-applied-view.component';

describe('PlinthAppliedViewComponent', () => {
  let component: PlinthAppliedViewComponent;
  let fixture: ComponentFixture<PlinthAppliedViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlinthAppliedViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlinthAppliedViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
