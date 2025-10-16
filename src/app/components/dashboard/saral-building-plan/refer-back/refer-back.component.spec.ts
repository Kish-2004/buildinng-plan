/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ReferBackComponent } from './refer-back.component';

describe('ReferBackComponent', () => {
  let component: ReferBackComponent;
  let fixture: ComponentFixture<ReferBackComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReferBackComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReferBackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
