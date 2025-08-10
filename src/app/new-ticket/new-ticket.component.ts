import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {FunctionalUserService} from '../services/functional-user.service';
import {ActivatedRoute, Router} from '@angular/router';
import {TicketService} from '../services/ticket.service';
import {MaterialService} from '../services/material.service';
import {Material} from '../../model/material';
import {FunctionalUser} from '../../model/customer';

@Component({
  selector: 'app-new-ticket',
  standalone: false,
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent implements OnInit{
  newTicketFormGroup!: FormGroup;
  divisionNames!:Array<string>;
  functionalUsers!:Array<FunctionalUser>;
  specificMaterialCategories!: Array<string>;
  specificMaterial!: Array<Material>;
  selectedTicketId:number|null = null;
  editMode: boolean = false;
  constructor(private functionalUserService: FunctionalUserService,
              private ticketService:TicketService,
              private materialService:MaterialService,
              private fb: FormBuilder,
              private router: Router,
              private activatedRoute: ActivatedRoute) {}

  ngOnInit():void{
    this.initForm();
    this.loadData();
  }
  initForm(){
    this.newTicketFormGroup = this.fb.group({
      functionalUserId:['', Validators.required],
      divisionName :['', Validators.required],
      category :['', Validators.required],
      materialId:['', Validators.required],
      reason:['', Validators.required],
    })
  }
  loadData():void{
    this.functionalUserService.getDivisionsName().subscribe({
      next:(data)=>this.divisionNames = data,
      error: (error)=>console.log(error)
    });
    this.newTicketFormGroup.get("divisionName")?.valueChanges.subscribe({
      next:(data:string)=>{
        this.materialService.getCategoryByDivision(data).subscribe({
          next:(response)=>this.specificMaterialCategories = response,
          error: (error)=>console.log("failed to load specific categories based on a selected division",error)
        });
        this.functionalUserService.specificDivisionUsers(data).subscribe({
          next:(response)=>this.functionalUsers = response,
          error: (error)=>console.log("failed to load specific functional users based on a selected division",error)
        });
      },
      error: (error)=>console.log("failed to change division",error)
    })
    this.newTicketFormGroup.get("category")?.valueChanges.subscribe({
      next:(data:string)=>this.materialService.getMaterialByCategoryAndDivision(data,this.newTicketFormGroup.get("divisionName")?.value).subscribe({
        next:(response)=>this.specificMaterial = response,
        error: (error)=>console.log("failed to load materials that belongs to one category",error)
      }),
      error: (error)=>console.log("failed to change change Category",error)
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
      functionalUserId:ticketFormValue.functionalUserId,
      materialId: ticketFormValue.materialId,
      reason:ticketFormValue.reason
    }
        if(this.editMode  && this.selectedTicketId){
          this.ticketService.updateTicket(this.selectedTicketId,payload).subscribe({
            next:()=>{
              alert("Fonctionnaire est modifié avec succés");
              this.router.navigateByUrl('/functionalUser')
            },
            error: (error)=>console.log('Update Failed',error)
          })
        }
        else {
          this.ticketService.createTicket(payload).subscribe({
            next:()=>{
              alert("Ticket est enregistré avec succés");
              this.newTicketFormGroup.reset();
            },
            error:(error)=>console.log("failed to create the ticket",error)
          });
        }
  }
  getDetail(material: Material, key: string){
    return material.materialDetailDTOS?.find(d => d.name === key)?.value;
  }

}
