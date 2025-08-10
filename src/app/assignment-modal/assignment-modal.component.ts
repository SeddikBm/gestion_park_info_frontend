import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MaterialService} from '../services/material.service';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {FunctionalUserService} from '../services/functional-user.service';
import {FunctionalUser} from '../../model/customer';
import {AssignmentService} from '../services/assignment.service';
import {Material} from '../../model/material';

@Component({
  selector: 'app-assignment-modal',
  standalone: false,
  templateUrl: './assignment-modal.component.html',
  styleUrl: './assignment-modal.component.css'
})
export class AssignmentModalComponent implements OnInit{

  assignmentForm!: FormGroup;
  divisionNames!: string[];
  functionalUsers!:Array<FunctionalUser>;
  showPdfButton = false;
  errorMessage!: string;
  assignmentId!:number;
  currentDivision!:string;

  constructor(private fb: FormBuilder,
              private materialService: MaterialService,
              private assignmentService: AssignmentService,
              private functionalUserService: FunctionalUserService,
              public dialogRef: MatDialogRef<AssignmentModalComponent>,
              @Inject(MAT_DIALOG_DATA) public data: { material:Material ; mode:"AFFECTATION"|"REAFFECTATION"}){}

  ngOnInit() {
    this.assignmentForm = this.fb.group({
      divisionName: ["", Validators.required],
      functionalUserId: ["", Validators.required],
      remarks: ["", Validators.required],
    });
    this.loadData();
  }

  loadData() {
      this.materialService.getDivisionsName().subscribe({
        next: (data) => {
          this.divisionNames = data
          if(this.data.mode==="REAFFECTATION"){
            this.currentDivision = this.data.material.divisionName;
            this.divisionNames = this.divisionNames.filter(div => div !== this.currentDivision);
          }
        },
        error: (error) => {
          this.errorMessage = error.message;
          console.log("failed to load division names",error);
        },
      });


    this.assignmentForm.get("divisionName")?.valueChanges.subscribe({
      next: (division)=>{
        this.functionalUserService.specificDivisionUsers(division).subscribe({
          next: (data) => {
              this.functionalUsers = data;
              this.assignmentForm.get("functionalUserId")?.reset();
          },
          error: (error) => console.log("failed to load functional users",error)
        });
      },
      error: (error) => {
        console.log("failed to change the name of a division",error)
      }
    })

  }

  submit() {
    if (this.assignmentForm.invalid) return;

    const payload = {
      materialId: this.data.material.id,
      ...this.assignmentForm.value,
    };


  if (this.data.mode === 'AFFECTATION') {
      this.assignmentService.assignMaterial(payload).subscribe({
          next: (assignment) =>{
            this.showPdfButton = true;
            this.assignmentId = +assignment.id;
          },
          error: (error) => console.log("failed to assign material",error)
      });
  }else {
    this.assignmentService.reassignMaterial(payload).subscribe({
      next: (reassignment) =>{
        this.showPdfButton = true;
        this.assignmentId = +reassignment.id;
      },
      error: (error) => console.log("failed to reassign material",error)
    });
  }
  }

  exportToPdf(id: number) {
    this.assignmentService.exportAffectationPdf(id).subscribe((pdfBlob) => {
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'affectation.pdf';
     // window.open(url);
      link.click();
    });
    this.dialogRef.close(true);
  }

}
