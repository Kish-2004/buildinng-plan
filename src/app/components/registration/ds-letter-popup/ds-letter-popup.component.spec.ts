import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DsLetterPopupComponent } from './ds-letter-popup.component';

describe('DsLetterPopupComponent', () => {
  let component: DsLetterPopupComponent;
  let fixture: ComponentFixture<DsLetterPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DsLetterPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DsLetterPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
