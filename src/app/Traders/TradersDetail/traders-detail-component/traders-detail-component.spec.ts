import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradersDetailComponent } from './traders-detail-component';

describe('TraderDetailcomponent', () => {
  let component: TradersDetailComponent;
  let fixture: ComponentFixture<TradersDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradersDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TradersDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
