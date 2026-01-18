import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradesDetailComponent } from './trades-detail-component';

describe('TradesDetailComponent', () => {
  let component: TradesDetailComponent;
  let fixture: ComponentFixture<TradesDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradesDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TradesDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
