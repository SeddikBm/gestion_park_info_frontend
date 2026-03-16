import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixTicketComponent } from './fix-ticket.component';

describe('FixTicketComponent', () => {
  let component: FixTicketComponent;
  let fixture: ComponentFixture<FixTicketComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FixTicketComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FixTicketComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
