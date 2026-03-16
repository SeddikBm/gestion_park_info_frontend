import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {FunctionalUser} from '../../model/customer';
import {MaterialService} from '../services/material.service';
import {AssignmentService} from '../services/assignment.service';
import {FunctionalUserService} from '../services/functional-user.service';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {Material} from '../../model/material';
import {Ticket} from '../../model/ticket';
import {TicketService} from '../services/ticket.service';
import {AuthService} from '../services/auth.service';

@Component({
  selector: 'app-close-ticket-modal',
  standalone: false,
  templateUrl: './close-ticket-modal.component.html',
  styleUrl: './close-ticket-modal.component.css'
})
export class CloseTicketModalComponent implements OnInit{
  closeTicketForm!: FormGroup;
  technicianId!:number;
  showPdfButton = false;
  errorMessage!: string;


  constructor(private fb: FormBuilder,
              private ticketService: TicketService,
              private authService: AuthService,
              private functionalUserService: FunctionalUserService,
              public dialogRef: MatDialogRef<CloseTicketModalComponent>,
              @Inject(MAT_DIALOG_DATA) public data:{ ticket:Ticket ; mode:"close"|"addDescription"}){}

  ngOnInit() {
    if (this.data.mode=="close"){
      this.closeTicketForm = this.fb.group({
        closingDate: ["", Validators.required],
        description: ["", Validators.required],
      });
    }else {
      this.closeTicketForm = this.fb.group({
        description: ["", Validators.required],
      });
    }

  }


  submit() {
    if (this.closeTicketForm.invalid) return;
    if(this.data.mode=="close"){
      this.functionalUserService.getFunctionalUserByEmail(this.authService.userName).subscribe({
        next: data => {
          console.log(data);
          const payload = {
            ...this.closeTicketForm.value,
            technicianId: data.id
          };
          console.log(payload);
          this.ticketService.closeTicket(this.data.ticket.id,payload).subscribe({
            next: (intervention) =>{
              console.log(intervention);
              this.showPdfButton = true;
            },
            error: (error) => console.log("failed to close ticket",error)
          });
        },
        error: error => { console.log("failed to load functional user",error);
        }
      });
    }else{
      this.ticketService.addDescriptionToClosedTicket(this.data.ticket.id,this.closeTicketForm.value).subscribe({
        next: (intervention) =>{
          console.log("success");
          this.showPdfButton = true;
        },
        error: (error) => console.log("failed to add description to ticket",error)
      })
    }

  }

  exportToPdf(id: number) {
    this.ticketService.exportTicketPdf(id).subscribe({
      next: (pdfBlob) => {
        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ticket-${id}.pdf`;
        link.click();
      },
      error: (err) => {
        console.error('Export PDF échoué', err);
      }
    });
    this.dialogRef.close(true);
  }

}


