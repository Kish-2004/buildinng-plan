import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentSanctionComponent } from './department-sanction.component';

describe('DepartmentSanctionComponent', () => {
  let component: DepartmentSanctionComponent;
  let fixture: ComponentFixture<DepartmentSanctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DepartmentSanctionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepartmentSanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
