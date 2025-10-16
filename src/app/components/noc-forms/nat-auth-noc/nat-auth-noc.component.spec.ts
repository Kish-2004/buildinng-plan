import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NatAuthNOCComponent } from './nat-auth-noc.component';

describe('NatAuthNOCComponent', () => {
  let component: NatAuthNOCComponent;
  let fixture: ComponentFixture<NatAuthNOCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NatAuthNOCComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NatAuthNOCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
