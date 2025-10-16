import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DuacFinalViewComponent } from './duac-final-view.component';

describe('DuacFinalViewComponent', () => {
  let component: DuacFinalViewComponent;
  let fixture: ComponentFixture<DuacFinalViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DuacFinalViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DuacFinalViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
