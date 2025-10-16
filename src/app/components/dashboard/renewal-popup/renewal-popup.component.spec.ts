import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenewalPopupComponent } from './renewal-popup.component';

describe('RenewalPopupComponent', () => {
  let component: RenewalPopupComponent;
  let fixture: ComponentFixture<RenewalPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RenewalPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RenewalPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
