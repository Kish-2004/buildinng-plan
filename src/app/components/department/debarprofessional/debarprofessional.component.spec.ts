import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DebarprofessionalComponent } from './debarprofessional.component';

describe('DebarprofessionalComponent', () => {
  let component: DebarprofessionalComponent;
  let fixture: ComponentFixture<DebarprofessionalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DebarprofessionalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DebarprofessionalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
