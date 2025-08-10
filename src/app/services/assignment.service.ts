import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Assignment} from '../../model/assignment';

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {
  private backendHost = 'http://localhost:8080';
  constructor(private http:HttpClient) { }
  public assignMaterial(assignment:object): Observable<Assignment> {
    return this.http.post<Assignment>(this.backendHost + '/assignment', assignment);
  }
  public reassignMaterial(assignment:object): Observable<Assignment> {
    return this.http.post<Assignment>(this.backendHost + '/reassignment', assignment);
  }
  public getHistory(materialId:number): Observable<Array<Assignment>> {
    return this.http.get<Array<Assignment>>(this.backendHost + '/assignment/'+ materialId);
  }
  public returnAssignment(materialId:number, materialStatus:string,remarks:string): Observable<Assignment>{
    return this.http.get<Assignment>(this.backendHost + '/returnAssignment/'+ materialId +'?materialStatus='+materialStatus+'&remarks='+remarks);
  }
  public exportAffectationPdf(assignmentId: number):Observable<Blob> {
    return this.http.get(this.backendHost + '/assignment/'+assignmentId+'/decharge', { responseType: 'blob' });
  }

}
