import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RailwayNocFormComponent } from './railway-noc-form.component';

describe('RailwayNocFormComponent', () => {
  let component: RailwayNocFormComponent;
  let fixture: ComponentFixture<RailwayNocFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RailwayNocFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RailwayNocFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
