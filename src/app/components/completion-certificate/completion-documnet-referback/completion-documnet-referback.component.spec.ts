import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletionDocumnetReferbackComponent } from './completion-documnet-referback.component';

describe('CompletionDocumnetReferbackComponent', () => {
  let component: CompletionDocumnetReferbackComponent;
  let fixture: ComponentFixture<CompletionDocumnetReferbackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletionDocumnetReferbackComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletionDocumnetReferbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
