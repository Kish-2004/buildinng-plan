import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CifFinalViewComponent } from './cif-final-view.component';

describe('CifFinalViewComponent', () => {
  let component: CifFinalViewComponent;
  let fixture: ComponentFixture<CifFinalViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CifFinalViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CifFinalViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
