import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CifNOCComponent } from './cif-noc.component';

describe('CifNOCComponent', () => {
  let component: CifNOCComponent;
  let fixture: ComponentFixture<CifNOCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CifNOCComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CifNOCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
