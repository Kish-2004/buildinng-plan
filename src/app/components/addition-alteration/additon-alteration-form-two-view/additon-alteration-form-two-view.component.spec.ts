import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditonAlterationFormTwoViewComponent } from './additon-alteration-form-two-view.component';

describe('AdditonAlterationFormTwoViewComponent', () => {
  let component: AdditonAlterationFormTwoViewComponent;
  let fixture: ComponentFixture<AdditonAlterationFormTwoViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdditonAlterationFormTwoViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditonAlterationFormTwoViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
