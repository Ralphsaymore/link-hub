import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecentListingsComponent } from './recent-listings-component';

describe('RecentListingsComponent', () => {
  let component: RecentListingsComponent;
  let fixture: ComponentFixture<RecentListingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecentListingsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecentListingsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
