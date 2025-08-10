import {Component, Inject} from '@angular/core';
import {MatDialogRef,MAT_DIALOG_DATA} from '@angular/material/dialog';

@Component({
  selector: 'app-material-details-dialog',
  standalone: false,
  templateUrl: './material-details-dialog.component.html',
  styleUrl: './material-details-dialog.component.css'
})

export class MaterialDetailsDialogComponent {
  constructor(public dialogRef: MatDialogRef<MaterialDetailsDialogComponent>,
  @Inject(MAT_DIALOG_DATA) public data: any) {
  }
}
