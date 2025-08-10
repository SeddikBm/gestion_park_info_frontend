import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Material} from '../../model/material';
import {Observable} from 'rxjs';
import {PageEvent} from '@angular/material/paginator';
import {Page} from '../../model/page';
import {SearchMaterial} from '../../model/searchMaterial';

@Injectable({
  providedIn: 'root'
})
export class MaterialService {
  private backendHost = 'http://localhost:8080';
  constructor(private http: HttpClient) { }
  public getMaterials(page:number,size:number):Observable<Page<Material>>{
    return this.http.get<Page<Material>>(this.backendHost + '/materials?page='+page+'&size='+size);
  }
  public searchMaterials(search:SearchMaterial,page:number,size:number):Observable<Page<Material>>{
    return this.http.post<Page<Material>>(this.backendHost + '/materials/search?page='+page+'&size='+size,search);
  }
  public deleteMaterial(id:number):Observable<any> {
    return this.http.delete(this.backendHost + '/material/'+id);
  }
  public updateMaterial(material:Material,id:number):Observable<Material> {
    return this.http.put<Material>(this.backendHost + '/material/'+id, material);
  }
  public getMaterial(id:number):Observable<Material> {
    return this.http.get<Material>(this.backendHost + '/materials/'+id);
  }

  public getHealthStatus():Observable<Array<string>>{
    return this.http.get<Array<string>>(this.backendHost + '/material/heathStatus');
  }
  public getCategories():Observable<Array<string>>{
    return this.http.get<Array<string>>(this.backendHost + '/material/categories');
  }
  public getDivisionsName(): Observable<Array<string>> {
    return this.http.get<Array<string>>(this.backendHost + '/functionalUsers/divisionsName');
  }

  public createMaterial(material:Material): Observable<Material> {
    return this.http.post<Material>(this.backendHost + '/material',material);
  }
  public uploadImage(id:number,formData: FormData): Observable<any> {
    return this.http.post<Material>(this.backendHost + '/material/'+id+'/upload-image',formData);
  }
  public getCategoryByDivision(divisionName:string): Observable<Array<string>> {
    return this.http.get<Array<string>>(this.backendHost + '/material/specific/'+divisionName+'/categories');
  }
  public getMaterialByCategoryAndDivision(materialCategory:string,divisionName:string): Observable<Array<Material>> {
    return this.http.get<Array<Material>>(this.backendHost + '/material/specific?materialCategory='+materialCategory+'&divisionName='+divisionName);
  }
}
