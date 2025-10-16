import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletionFullFormViewComponent } from './completion-full-form-view.component';

describe('CompletionFullFormViewComponent', () => {
  let component: CompletionFullFormViewComponent;
  let fixture: ComponentFixture<CompletionFullFormViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletionFullFormViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletionFullFormViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
