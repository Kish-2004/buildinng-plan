import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UptoSanctionComponent } from './upto-sanction.component';

describe('UptoSanctionComponent', () => {
  let component: UptoSanctionComponent;
  let fixture: ComponentFixture<UptoSanctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UptoSanctionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UptoSanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
