import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DjbNOCComponent } from './djb-noc.component';

describe('DjbNOCComponent', () => {
  let component: DjbNOCComponent;
  let fixture: ComponentFixture<DjbNOCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DjbNOCComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DjbNOCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
