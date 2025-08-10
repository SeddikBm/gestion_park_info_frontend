import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {FunctionalUser} from '../../model/customer';
import {MaterialService} from '../services/material.service';
import {AssignmentService} from '../services/assignment.service';
import {FunctionalUserService} from '../services/functional-user.service';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {AssignmentModalComponent} from '../assignment-modal/assignment-modal.component';
import {formatDate} from '@angular/common';
import {Material} from '../../model/material';

@Component({
  selector: 'app-return-stock-modal',
  standalone: false,
  templateUrl: './return-stock-modal.component.html',
  styleUrl: './return-stock-modal.component.css'
})
export class ReturnStockModalComponent implements OnInit {
  returnStockForm!: FormGroup;
  materialHealthStatus!:Array<string>;
  errorMessage!: string;

  constructor(private fb: FormBuilder,
              private materialService: MaterialService,
              private assignmentService: AssignmentService,
              public dialogRef: MatDialogRef<ReturnStockModalComponent>,
              @Inject(MAT_DIALOG_DATA) public data: { material: Material }){}

  ngOnInit() {
    this.returnStockForm = this.fb.group({
      materialStatus: ["", Validators.required],
      remarks: [""],
    });

    this.loadData();
  }

  loadData() {
    this.materialService.getHealthStatus().subscribe({
      next: (data) =>{
        this.materialHealthStatus = data;
        const currentHealth = this.data.material.healthStatus;
        this.materialHealthStatus=this.materialHealthStatus.slice(this.materialHealthStatus.indexOf(currentHealth));
      },
      error: (error) => {
        this.errorMessage = error.message;
        console.log("failed to load material health status",error);
      },
    });
  }

  submit() {
    if (this.returnStockForm.invalid) return;
    this.assignmentService.returnAssignment(this.data.material.id,this.returnStockForm.get("materialStatus")?.value,this.returnStockForm.get("remarks")?.value).subscribe({
      next: (data) => {
        formatDate(data.returnDate, 'yyyy-MM-dd', 'en');
        console.log(data);
        this.dialogRef.close(true);
      },
      error: (error) => console.log("failed to return the material to stock",error),
    })
  }

}
