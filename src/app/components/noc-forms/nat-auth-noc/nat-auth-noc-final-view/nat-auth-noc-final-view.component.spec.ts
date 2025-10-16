import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NatAuthNocFinalViewComponent } from './nat-auth-noc-final-view.component';

describe('NatAuthNocFinalViewComponent', () => {
  let component: NatAuthNocFinalViewComponent;
  let fixture: ComponentFixture<NatAuthNocFinalViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NatAuthNocFinalViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NatAuthNocFinalViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
