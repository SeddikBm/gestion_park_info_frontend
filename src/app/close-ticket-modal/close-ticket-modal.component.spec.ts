import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CloseTicketModalComponent } from './close-ticket-modal.component';

describe('CloseTicketModalComponent', () => {
  let component: CloseTicketModalComponent;
  let fixture: ComponentFixture<CloseTicketModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CloseTicketModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CloseTicketModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
