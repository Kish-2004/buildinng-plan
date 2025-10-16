import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DmrcNOCComponent } from './dmrc-noc.component';

describe('DmrcNOCComponent', () => {
  let component: DmrcNOCComponent;
  let fixture: ComponentFixture<DmrcNOCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DmrcNOCComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DmrcNOCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
