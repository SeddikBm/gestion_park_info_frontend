import {Component, OnInit} from '@angular/core';
import {catchError, map, Observable, of, throwError} from 'rxjs';
import {Material} from '../../model/material';
import {FormBuilder, FormGroup} from '@angular/forms';
import {MaterialService} from '../services/material.service';
import {MatDialog} from '@angular/material/dialog';
import {MaterialDetailsDialogComponent} from '../material-details-dialog/material-details-dialog.component';
import {AuthService} from '../services/auth.service';
import {FunctionalUserService} from '../services/functional-user.service';

@Component({
  selector: 'app-material-division',
  standalone: false,
  templateUrl: './material-division.component.html',
  styleUrl: './material-division.component.css'
})
export class MaterialDivisionComponent implements OnInit{
  materials!: Observable<Material[]>;
  errorMessage!: string;
  divisionName!: string;
  materialFormGroup!: FormGroup;
  materialCategories!:string[];
  materielHealthStatus!: string[];
  currentPage = 0;
  pageSize = 10;
  totalPages = 0;
  totalTickets=0;

  constructor(private materialService:MaterialService, private fb: FormBuilder,private dialog: MatDialog,private authService: AuthService,private functionalUserService:FunctionalUserService) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMaterials();
    this.materialService.getCategories().subscribe({
      next: (data) => (this.materialCategories = data),
      error: (error) => {
        this.errorMessage = error.message;
        console.log("failed to load categories",error);
      },
    });
    this.materialService.getHealthStatus().subscribe({
      next: (data) => (this.materielHealthStatus = data),
      error: (error) => {
        this.errorMessage = error.message;
        console.log("failed to load materiel health status",error);
      },
    });
  }

  initForm(): void {
    this.materialFormGroup = this.fb.group({
      inventoryNumber: [''],
      category: [''],
      healthStatus: [''],
      acquisitionDateFrom: [''],
      acquisitionDateTo: [''],
      warrantyEndDateFrom: [''],
      warrantyEndDateTo: ['']
    });
  }
  loadMaterials(): void {
    this.functionalUserService.getFunctionalUserByEmail(this.authService.userName).subscribe({
      next:(data)=>{
        this.divisionName = data.divisionName;
        this.materials=this.materialService.getMaterialsByDivision(data.divisionName,this.currentPage,this.pageSize).pipe(
          map((page) => {
            this.totalPages = page.totalPages;
            this.totalTickets=page.totalElements;
            return page.content;
          }),
          catchError((error) => {
            this.errorMessage = error.message;
            console.log('failed to load materials',error);
            return throwError(()=>error);
          }));
      },
      error: (error) => {
        this.errorMessage = error.message;
        console.log("failed to load functionalUser",error)
      }
    })


  }
  onSearch(){
    let searchValue = this.materialFormGroup.value;
    if (searchValue.healthStatus === '') {
      searchValue.healthStatus = null;
    }
    if (searchValue.category === '') {
      searchValue.category = null;
    }
    console.log(searchValue);
    const payload={
      ...searchValue,
      divisionName: this.divisionName
    }
    this.materials=this.materialService.searchMaterials(payload,this.currentPage,this.pageSize).pipe(
      map((page) => {
        this.totalPages = page.totalPages;
        return page.content;
      }),
      catchError((error) => {
        this.errorMessage = error.message;
        console.log('failed to search materials',error);
        return of([]);
      }));

  }
  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadMaterials();
    }
  }

  reset() {
    this.materialFormGroup.reset();
    this.loadMaterials();
  }

  openMaterialDetails(material: any): void {
    this.dialog.open(MaterialDetailsDialogComponent, {
      data: material,
      width: '90%', // 90% de l'écran
      maxWidth: '700px',
      panelClass: 'custom-dialog'
    });
  }

}
