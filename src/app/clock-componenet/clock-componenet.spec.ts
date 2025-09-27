import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClockComponenet } from './clock-componenet';

describe('ClockComponenet', () => {
  let component: ClockComponenet;
  let fixture: ComponentFixture<ClockComponenet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClockComponenet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClockComponenet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
