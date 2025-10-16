import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RailwayFinalSubmitViewComponent } from './railway-final-submit-view.component';

describe('RailwayFinalSubmitViewComponent', () => {
  let component: RailwayFinalSubmitViewComponent;
  let fixture: ComponentFixture<RailwayFinalSubmitViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RailwayFinalSubmitViewComponent ]
    })
    .compileComponents();
    // 

    fixture = TestBed.createComponent(RailwayFinalSubmitViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
