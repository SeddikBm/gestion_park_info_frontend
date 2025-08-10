import { Component, OnInit } from '@angular/core';
import { FunctionalUserService } from '../services/functional-user.service';
import {catchError, map, Observable, throwError} from 'rxjs';
import { FunctionalUser } from '../../model/customer';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-functional-user',
  standalone: false,
  templateUrl: './functional-user.component.html',
  styleUrl: './functional-user.component.css',
})
export class FunctionalUserComponent implements OnInit {
  functionalUser!: Observable<Array<FunctionalUser>>;
  errorMessage!: string;
  functionalUserFormGroup!: FormGroup;
  functionValues!:string[];
  divisionsName!: string[];

  constructor(private functionalUserService: FunctionalUserService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadFunctionalUsers();
    this.functionalUserService.getFunctions().subscribe({
      next: (data) => (this.functionValues = data),
      error: (error) => {
        this.errorMessage = error.message;
        console.log(error);
      },
    });
      this.functionalUserService.getDivisionsName().subscribe({
      next: (data) => (this.divisionsName = data),
      error: (error) => {
        this.errorMessage = error.message;
        console.log(error);
      },
    });
  }

  initForm(): void {
    this.functionalUserFormGroup = this.fb.group({
      fullName: [''],
      cin: [''],
      email: ['', Validators.email],
      phone: [''],
      divisionName: [''],
      function:['']
    });
  }
  loadFunctionalUsers(): void {
    this.functionalUser = this.functionalUserService.getFunctionalUsers().pipe(
      catchError((error) => {
        this.errorMessage = error.message;
        return throwError(()=>error);
      })
    );
  }

  handleSearchFormGroup() {
    let formValues = this.functionalUserFormGroup.value;
    if (formValues.function === '') {
      formValues.function = null;
    }
    console.log(formValues);
    this.functionalUser = this.functionalUserService.searchFunctionalUsers(formValues).pipe(
        catchError((error) => {
          this.errorMessage = error.message;
          return throwError(()=>error);
        })
    );
  }
  resetSearch() {
    this.functionalUserFormGroup.reset();
    this.loadFunctionalUsers();
  }

  handleDeleteFunctionalUser(user: FunctionalUser) {
    let message = confirm('voulez vous supprimer ce fonctionnaire ?');
    if (message) {
      this.functionalUserService.deleteFunctionalUser(user.id).subscribe({
        next: (res) => {
          this.functionalUser=this.functionalUser.pipe(
            map(data=>{
              let index = data.indexOf(user);
              data.slice(index,1);
              return data;
            })
          )
        },
        error: (error) => console.log(error),
      })
    }

  }
}
