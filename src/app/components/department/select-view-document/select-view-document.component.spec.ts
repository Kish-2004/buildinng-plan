import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectViewDocumentComponent } from './select-view-document.component';

describe('SelectViewDocumentComponent', () => {
  let component: SelectViewDocumentComponent;
  let fixture: ComponentFixture<SelectViewDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectViewDocumentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectViewDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
