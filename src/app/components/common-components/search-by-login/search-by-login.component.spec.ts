import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchByLoginComponent } from './search-by-login.component';

describe('SearchByLoginComponent', () => {
  let component: SearchByLoginComponent;
  let fixture: ComponentFixture<SearchByLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchByLoginComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchByLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
