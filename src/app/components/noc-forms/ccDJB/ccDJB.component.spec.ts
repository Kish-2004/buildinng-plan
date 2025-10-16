/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { CcDJBComponent } from './ccDJB.component';

describe('CcDJBComponent', () => {
  let component: CcDJBComponent;
  let fixture: ComponentFixture<CcDJBComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CcDJBComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CcDJBComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
