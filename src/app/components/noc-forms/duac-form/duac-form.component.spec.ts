import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DuacFormComponent } from './duac-form.component';

describe('DuacFormComponent', () => {
  let component: DuacFormComponent;
  let fixture: ComponentFixture<DuacFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DuacFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DuacFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
