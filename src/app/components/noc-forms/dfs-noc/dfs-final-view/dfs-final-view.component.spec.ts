import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DfsFinalViewComponent } from './dfs-final-view.component';

describe('DfsFinalViewComponent', () => {
  let component: DfsFinalViewComponent;
  let fixture: ComponentFixture<DfsFinalViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DfsFinalViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DfsFinalViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
