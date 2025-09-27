import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PorductCard } from './porduct-card';

describe('PorductCard', () => {
  let component: PorductCard;
  let fixture: ComponentFixture<PorductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PorductCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PorductCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
