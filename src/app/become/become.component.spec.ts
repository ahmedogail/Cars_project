import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BecomeComponent } from './become.component';

describe('BecomeComponent', () => {
  let component: BecomeComponent;
  let fixture: ComponentFixture<BecomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BecomeComponent]
    });
    fixture = TestBed.createComponent(BecomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
