import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReturnStockModalComponent } from './return-stock-modal.component';

describe('ReturnStockModalComponent', () => {
  let component: ReturnStockModalComponent;
  let fixture: ComponentFixture<ReturnStockModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReturnStockModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReturnStockModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
