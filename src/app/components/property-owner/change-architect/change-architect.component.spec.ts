import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeArchitectComponent } from './change-architect.component';

describe('ChangeArchitectComponent', () => {
  let component: ChangeArchitectComponent;
  let fixture: ComponentFixture<ChangeArchitectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChangeArchitectComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChangeArchitectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
