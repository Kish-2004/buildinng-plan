import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DjbFinalViewComponent } from './djb-final-view.component';

describe('DjbFinalViewComponent', () => {
  let component: DjbFinalViewComponent;
  let fixture: ComponentFixture<DjbFinalViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DjbFinalViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DjbFinalViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
