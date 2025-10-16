import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletionReferBackComponent } from './completion-refer-back.component';

describe('CompletionReferBackComponent', () => {
  let component: CompletionReferBackComponent;
  let fixture: ComponentFixture<CompletionReferBackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletionReferBackComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletionReferBackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
