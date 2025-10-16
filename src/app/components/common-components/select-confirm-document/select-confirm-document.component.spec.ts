import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectConfirmDocumentComponent } from './select-confirm-document.component';

describe('SelectConfirmDocumentComponent', () => {
  let component: SelectConfirmDocumentComponent;
  let fixture: ComponentFixture<SelectConfirmDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectConfirmDocumentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectConfirmDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
