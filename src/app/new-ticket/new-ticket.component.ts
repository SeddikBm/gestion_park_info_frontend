import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {FunctionalUserService} from '../services/functional-user.service';
import {ActivatedRoute, Router} from '@angular/router';
import {TicketService} from '../services/ticket.service';
import {MaterialService} from '../services/material.service';
import {Material} from '../../model/material';
import {FunctionalUser} from '../../model/customer';
import {AuthService} from '../services/auth.service';
import {readTsconfig} from '@angular-devkit/build-angular/src/utils/read-tsconfig';

@Component({
  selector: 'app-new-ticket',
  standalone: false,
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent implements OnInit{
  functionalUserId!:number;
  newTicketFormGroup!: FormGroup;
  selectedTicketId:number|null = null;
  editMode: boolean = false;
  constructor(private ticketService:TicketService,
              private functionalUserService:FunctionalUserService,
              private authService:AuthService,
              private fb: FormBuilder,
              private router: Router,
              private activatedRoute: ActivatedRoute) {}

  ngOnInit():void{
    this.initForm();
    this.loadData();
  }
  initForm(){
    this.newTicketFormGroup = this.fb.group({
      subject:['', Validators.required],
      description:['', Validators.required],
    })
  }
  loadData():void{
    const username = this.authService.userName;
    console.log(username);
    this.functionalUserService.getFunctionalUserByEmail(username).subscribe({
      next: data => {
        console.log(data);
        this.functionalUserId= data.id;
      },
      error: error => console.log(error)
    })
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    if(id){
      this.editMode=true;
      this.selectedTicketId= +id;
      this.ticketService.getTicket(this.selectedTicketId).subscribe({
        next:(data)=>{
          console.log(data);
          this.newTicketFormGroup.patchValue(data)
        },

        error: (error)=>console.log(error)

      });
    }
  }

  handleSaveOrUpdateTicket() {
    let ticketFormValue = this.newTicketFormGroup.value;
    const payload={
      functionalUserId:+this.functionalUserId,
      subject:ticketFormValue.subject,
      description:ticketFormValue.description,
    }
    console.log("payload envoyé",payload);
        if(this.editMode  && this.selectedTicketId){
          this.ticketService.updateTicket(this.selectedTicketId,payload).subscribe({
            next:()=>{
              alert("Ticket est modifié avec succés");
              this.router.navigateByUrl('/template/myTickets')
            },
            error: (error)=>console.log('Update Failed',error)
          })
        }
        else {
          this.ticketService.createTicket(payload).subscribe({
            next:()=>{
              alert("Ticket est enregistré avec succés");
              this.router.navigateByUrl('/template/myTickets')
            },
            error:(error)=>console.log("failed to create the ticket",error)
          });
        }
  }

}
