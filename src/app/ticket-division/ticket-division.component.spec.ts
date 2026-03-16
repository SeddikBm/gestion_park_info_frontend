import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketDivisionComponent } from './ticket-division.component';

describe('TicketDivisionComponent', () => {
  let component: TicketDivisionComponent;
  let fixture: ComponentFixture<TicketDivisionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TicketDivisionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketDivisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
