import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowitComponent } from './howit.component';

describe('HowitComponent', () => {
  let component: HowitComponent;
  let fixture: ComponentFixture<HowitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HowitComponent]
    });
    fixture = TestBed.createComponent(HowitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
