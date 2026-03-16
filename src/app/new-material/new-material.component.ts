import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {MaterialService} from '../services/material.service';
import {ActivatedRoute, Router} from '@angular/router';
import {Material} from '../../model/material';
import {MaterialDetailsCategoryField} from '../../model/materialDetailsCategoryField';
import {MaterialDetailsField} from '../../model/materialDetailsField';
import {formatDate} from '@angular/common';

@Component({
  selector: 'app-new-material',
  standalone: false,
  templateUrl: './new-material.component.html',
  styleUrl: './new-material.component.css'
})
export class NewMaterialComponent implements OnInit {

  newMaterialFormGroup!: FormGroup;
  errorMessage!: string;
  materialCategories!:string[];
  materielHealthStatus!: string[];
  selectedUserId:number|null = null;
  editMode: boolean = false;
  imageFile:File | null = null;
  previewUrl: string = '';
  selectedCategoryFields!:MaterialDetailsField[];
  constructor(private materialService:MaterialService,private fb: FormBuilder,private router: Router,private activatedRoute: ActivatedRoute) {}
  ngOnInit():void{
    this.initForm();
    this.loadData();
  }
  initForm(){
    this.newMaterialFormGroup = this.fb.group({
      inventoryNumber: ['', Validators.required],
      category: ['', Validators.required],
      serialNumber: ['', Validators.required],
      aquisitionDate: ['', Validators.required],
      warrantyEndDate: ['', Validators.required],
      healthStatus: ['', Validators.required],
      materialDetails: this.fb.group({})
    });
    this.newMaterialFormGroup.get('category')?.valueChanges.subscribe(category => {
      this.setDynamicFields(category);
    });
  }
  setDynamicFields(category:string):void{
    const detailGroup = this.fb.group({});
    this.selectedCategoryFields = MaterialDetailsCategoryField[category] || [];


    if (this.selectedCategoryFields.length > 0) {
      this.selectedCategoryFields.forEach(field => {
      detailGroup.addControl(field.key, new FormControl('',field.required ? Validators.required : []));
      });
      this.newMaterialFormGroup.setControl('materialDetails', detailGroup);
    }
  }
  loadData():void{
    this.materialService.getHealthStatus().subscribe({
      next: (data) => (this.materielHealthStatus = data),
      error: (error) => {
        this.errorMessage = error.message;
        console.log("failed to load materiel health status",error);
      },
    });
    this.materialService.getCategories().subscribe({
      next: (data) => (this.materialCategories = data),
      error: (error) => {
        this.errorMessage = error.message;
        console.log("failed to load categories",error);
      },
    });
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    if(id){
      this.editMode=true;
      this.selectedUserId= +id;
      this.materialService.getMaterial(this.selectedUserId).subscribe({
        next:(data)=>{
          console.log(data);
          const materialDetails: Record<string, any> = {};
          data.materialDetailDTOS?.forEach((d: any) => {
            materialDetails[d.name] = d.value;
          });
          this.newMaterialFormGroup.patchValue({
            ...data,
            aquisitionDate: formatDate(data.aquisitionDate, 'yyyy-MM-dd', 'en'),
            warrantyEndDate: formatDate(data.warrantyEndDate, 'yyyy-MM-dd', 'en'),
            materialDetails
          });
          if (data.imageUrl) {
            this.previewUrl = `http://localhost:8080${data.imageUrl}`;
          }
        },

        error: (error)=>console.log("failed to patch the data",error)

      });
    }
  }

  handleSaveOrUpdateFunctionalUser() {
    const formValue = this.newMaterialFormGroup.value;
    const material: Material = {
      ...formValue,
      materialDetailDTOS: Object.entries(formValue.materialDetails).map(([name, value]) => ({
        name,
        value
      }))
    };

    if(this.editMode  && this.selectedUserId ){
      this.materialService.updateMaterial(material,this.selectedUserId).subscribe({
        next:(updatedMaterial)=>{
          if (this.imageFile) {
            this.uploadImage(updatedMaterial.id);
          }
          alert("Materiel est modifié avec succés");
          this.router.navigateByUrl('/template/material')
        },
        error: (error)=>console.log('Update Failed',error)
      })
    }
    else {
        this.materialService.createMaterial(material).subscribe({
          next:(savedMaterial)=> {
            console.log(savedMaterial);
            if (this.imageFile) {
              this.uploadImage(savedMaterial.id);
            }
            alert("Matériel est enregistré avec succès");
            this.newMaterialFormGroup.reset();
            this.newMaterialFormGroup.removeControl('materialDetails');
            this.imageFile = null;
            this.previewUrl="";
          },
          error:(error)=>console.log("failed to save material",error)
        });

    }
  }
  onImageSelected(event: Event) {
    const fileInput = event.target as HTMLInputElement;
    if (fileInput.files && fileInput.files.length > 0) {
      this.imageFile = fileInput.files[0];

      const reader = new FileReader();
      reader.onload = e => this.previewUrl = reader.result as string;
      reader.readAsDataURL(this.imageFile);
    }
  }

  uploadImage(materialId: number) {
    const formData = new FormData();
    if (!this.imageFile) return;
    formData.append('file', this.imageFile);

    this.materialService.uploadImage(materialId,formData).subscribe({
      next: () => console.log("Image uploaded"),
      error: (error) =>console.log("failed to upload image",error)
    });
  }
}
