import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrdDashboardComponent } from './prd-dashboard.component';

describe('PrdDashboardComponent', () => {
  let component: PrdDashboardComponent;
  let fixture: ComponentFixture<PrdDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrdDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrdDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
