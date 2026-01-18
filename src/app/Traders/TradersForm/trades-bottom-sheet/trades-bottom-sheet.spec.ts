import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradesBottomSheet } from './trades-bottom-sheet';

describe('TradesBottomSheet', () => {
  let component: TradesBottomSheet;
  let fixture: ComponentFixture<TradesBottomSheet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradesBottomSheet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TradesBottomSheet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
