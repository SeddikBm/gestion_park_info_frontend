import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {Material} from '../../model/material';
import {FormBuilder, FormGroup} from '@angular/forms';
import {MaterialService} from '../services/material.service';
import {catchError, map, Observable, of, throwError} from 'rxjs';
import {MatDialog} from '@angular/material/dialog';
import {MaterialDetailsDialogComponent} from '../material-details-dialog/material-details-dialog.component';
import {AssignmentModalComponent} from '../assignment-modal/assignment-modal.component';
import {AssignmentService} from '../services/assignment.service';
import {formatDate} from '@angular/common';
import {ReturnStockModalComponent} from '../return-stock-modal/return-stock-modal.component';
import {HistoryModalComponent} from '../history-modal/history-modal.component';
declare var bootstrap:any;
@Component({
  selector: 'app-material',
  standalone: false,
  templateUrl: './material.component.html',
  styleUrl: './material.component.css'
})

export class MaterialComponent implements OnInit {

  materials!: Observable<Material[]>;
  errorMessage!: string;
  materialFormGroup!: FormGroup;
  materialCategories!:string[];
  materielHealthStatus!: string[];
  divisionsName!: string[];
  currentPage = 0;
  pageSize = 10;
  totalPages = 0;

  constructor(private materialService:MaterialService, private fb: FormBuilder,private dialog: MatDialog, private assignmentService: AssignmentService) {}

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
    this.materialService.getDivisionsName().subscribe({
      next: (data) => (this.divisionsName = data),
      error: (error) => {
        this.errorMessage = error.message;
        console.log("failed to load division names",error);
      },
    });
  }

  initForm(): void {
    this.materialFormGroup = this.fb.group({
      inventoryNumber: [''],
      inStock: [''],
      category: [''],
      healthStatus: [''],
      divisionName: [''],
      acquisitionDateFrom: [''],
      acquisitionDateTo: [''],
      warrantyEndDateFrom: [''],
      warrantyEndDateTo: ['']
    });
  }
  loadMaterials(): void {
      this.materials=this.materialService.getMaterials(this.currentPage,this.pageSize).pipe(
       map((page) => {
          this.totalPages = page.totalPages;
          return page.content;
        }),
        catchError((error) => {
          this.errorMessage = error.message;
          console.log('failed to load materials',error);
          return throwError(()=>error);
        }));
  }
  onSearch() {
    let searchValue = this.materialFormGroup.value;
    if (searchValue.healthStatus === '') {
      searchValue.healthStatus = null;
    }
    if (searchValue.category === '') {
      searchValue.category = null;
    }
    console.log(searchValue);
    this.materials=this.materialService.searchMaterials(searchValue,this.currentPage,this.pageSize).pipe(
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

  handleDeleteMaterial(mat: Material) {
      let message = confirm('voulez vous supprimer ce fonctionnaire ?');
      if (message) {
        this.materialService.deleteMaterial(mat.id).subscribe({
            next: (res) => {
              this.materials=this.materials.pipe(
                map(data=>{
                  let index = data.indexOf(mat);
                  data.slice(index,1);
                  return data;
                })
              )
            },
            error: (error) => console.log("failed to delete",error),
          })
      }
  }

  openMaterialDetails(material: any): void {
    this.dialog.open(MaterialDetailsDialogComponent, {
      data: material,
      width: '90%', // 90% de l'écran
      maxWidth: '700px',
      panelClass: 'custom-dialog'
    });
}

  openAffectModal(material:Material) {
    const dialogRef = this.dialog.open(AssignmentModalComponent, {
      width: '500px',
      data: {
        material,
        mode: 'AFFECTATION'
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
      if (result === true) {
        this.loadMaterials();
      }
    });
  }

  openReaffectModal(material:Material) {
    const dialogRef = this.dialog.open(AssignmentModalComponent, {
      width: '500px',
      data: {
        material,
        mode: 'REAFFECTATION'
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
      if (result === true) {
        this.loadMaterials();
      }
    });
  }

  returnToStock(material: Material) {
    const dialogRef = this.dialog.open(ReturnStockModalComponent, {
      width: '500px',
      data: {
        material,
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
      if (result === true) {
        this.loadMaterials();
      }
    });
  }

  openHistoryModal(material: Material) {
    this.dialog.open(HistoryModalComponent, {
      width: '90%', // 90% de l'écran
      maxWidth: '900px',
      data: {
        material,
      }
    });
  }

}
