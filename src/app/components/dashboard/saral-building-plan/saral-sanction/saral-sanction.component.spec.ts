import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralSanctionComponent } from './saral-sanction.component';

describe('SaralSanctionComponent', () => {
  let component: SaralSanctionComponent;
  let fixture: ComponentFixture<SaralSanctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralSanctionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralSanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
