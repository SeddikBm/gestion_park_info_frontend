import {Component, OnInit} from '@angular/core';
import {FunctionalUserService} from '../services/functional-user.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-new-functional-user',
  standalone: false,
  templateUrl: './new-functional-user.component.html',
  styleUrl: './new-functional-user.component.css'
})
export class NewFunctionalUserComponent implements OnInit {
  newFunctionalUserFormGroup!: FormGroup;
  functionValues!:Array<string>;
  divisionsName!: Array<string>;
  selectedUserId:number|null = null;
  editMode: boolean = false;
  constructor(private functionalUserService: FunctionalUserService,private fb: FormBuilder,private router: Router,private activatedRoute: ActivatedRoute) {}
  ngOnInit():void{
    this.initForm();
    this.loadData();
  }
  initForm(){
    this.newFunctionalUserFormGroup = this.fb.group({
      firstName :['', [Validators.required,Validators.pattern(/^[a-zA-Z\s]+$/)]],
      lastName :['', [Validators.required,Validators.pattern(/^[a-zA-Z\s]+$/)]],
      cin :['', [Validators.required,Validators.pattern(/^[A-Za-z]{2}[0-9]{5}$/)]],
      email :['', [Validators.required,Validators.email]],
      phone :['', [Validators.required,Validators.pattern(/^\d{10}$/)]],
      divisionName :['', Validators.required],
      function :['', Validators.required],
    })
  }
  loadData():void{
    this.functionalUserService.getFunctions().subscribe({
      next:(data)=>this.functionValues = data,
      error: (error)=>console.log(error)
    })
    this.functionalUserService.getDivisionsName().subscribe({
      next:(data)=>this.divisionsName = data,
      error: (error)=>console.log(error)
    });
    const id = this.activatedRoute.snapshot.paramMap.get("id");
      if(id){
        this.editMode=true;
        this.selectedUserId= +id;
        this.functionalUserService.getFunctionalUser(this.selectedUserId).subscribe({
          next:(data)=>{
            console.log(data);
            this.newFunctionalUserFormGroup.patchValue(data)
          },

          error: (error)=>console.log(error)

      });
      }
  }

  handleSaveOrUpdateFunctionalUser() {
    if(this.editMode  && this.selectedUserId ){
      this.functionalUserService.updateFunctionalUser(this.selectedUserId,this.newFunctionalUserFormGroup.value).subscribe({
        next:(data)=>{
          alert("Fonctionnaire est modifié avec succés");
          this.router.navigateByUrl('/functionalUser')
        },
        error: (error)=>console.log('Update Failed',error)
      })
    }
    else {
      let saveFunctionalUser = this.newFunctionalUserFormGroup.value;
      this.functionalUserService.createFunctionalUser(saveFunctionalUser).subscribe({
        next:(data)=>{
          alert("Fonctionnaire est enregistré avec succés");
          this.router.navigateByUrl("/functionalUser")
        },
        error:(error)=>console.log(error)
      });
    }

  }

  isRequired(controlName: string): boolean {
    return this.newFunctionalUserFormGroup.get(controlName)?.hasValidator(Validators.required) ?? false;
  }

}
