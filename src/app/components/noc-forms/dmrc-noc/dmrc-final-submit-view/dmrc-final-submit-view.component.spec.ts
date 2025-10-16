import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DmrcFinalSubmitViewComponent } from './dmrc-final-submit-view.component';

describe('DmrcFinalSubmitViewComponent', () => {
  let component: DmrcFinalSubmitViewComponent;
  let fixture: ComponentFixture<DmrcFinalSubmitViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DmrcFinalSubmitViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DmrcFinalSubmitViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
