import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {Material} from '../../model/material';
import {Assignment} from '../../model/assignment';
import {AssignmentService} from '../services/assignment.service';

@Component({
  selector: 'app-history-modal',
  standalone: false,
  templateUrl: './history-modal.component.html',
  styleUrl: './history-modal.component.css'
})
export class HistoryModalComponent implements OnInit {

  assignmentHistory!:Array<Assignment>

  constructor(public dialogRef: MatDialogRef<HistoryModalComponent>,
              private assignmentService: AssignmentService,
              @Inject(MAT_DIALOG_DATA) public data:{material:Material}) {
  }
    ngOnInit(): void {
      this.assignmentService.getHistory(+this.data.material.id).subscribe({
        next: data => {
          this.assignmentHistory = data;
        },
        error: err => {
          console.log(err);
        }
      })
    }

}
