import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CafOneSubmitComponent } from './caf-one-submit.component';

describe('CafOneSubmitComponent', () => {
  let component: CafOneSubmitComponent;
  let fixture: ComponentFixture<CafOneSubmitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CafOneSubmitComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CafOneSubmitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
