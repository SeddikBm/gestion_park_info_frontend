import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

@Component({
  selector: 'app-ticket-details-dialog',
  standalone: false,
  templateUrl: './ticket-details-dialog.component.html',
  styleUrl: './ticket-details-dialog.component.css'
})
export class TicketDetailsDialogComponent {
  constructor(public dialogRef: MatDialogRef<TicketDetailsDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data: any) {
  }

}
