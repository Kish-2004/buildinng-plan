import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FullFormViewComponent } from './full-form-view.component';

describe('FullFormViewComponent', () => {
  let component: FullFormViewComponent;
  let fixture: ComponentFixture<FullFormViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FullFormViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FullFormViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
