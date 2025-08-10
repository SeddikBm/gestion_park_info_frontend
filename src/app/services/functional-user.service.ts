import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FunctionalUser } from '../../model/customer';

@Injectable({
  providedIn: 'root',
})
export class FunctionalUserService {
  private backendHost = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  public getFunctionalUsers(): Observable<Array<FunctionalUser>> {
    return this.http.get<Array<FunctionalUser>>(this.backendHost + '/functionalUsers');
  }

  public searchFunctionalUsers(searchCriteria: FunctionalUser): Observable<Array<FunctionalUser>> {
    return this.http.post<Array<FunctionalUser>>(this.backendHost + '/functionalUsers/search', searchCriteria);
  }

  public getFunctions(): Observable<Array<string>> {
    return this.http.get<Array<string>>(this.backendHost + '/functionalUsers/function');
  }
  public getDivisionsName(): Observable<Array<string>> {
    return this.http.get<Array<string>>(this.backendHost + '/functionalUsers/divisionsName');
  }
  public createFunctionalUser(functionalUser:FunctionalUser): Observable<Array<FunctionalUser>> {
    return this.http.post<Array<FunctionalUser>>(this.backendHost + '/functionalUser',functionalUser);
  }
  public deleteFunctionalUser(id:number){
    return this.http.delete(this.backendHost + '/functionalUsers/${id}');
  }
  public getFunctionalUser(id:number):Observable<FunctionalUser>{
    return this.http.get<FunctionalUser>(this.backendHost + `/functionalUsers/${id}`);
  }
  public updateFunctionalUser(id:number,user:FunctionalUser):Observable<FunctionalUser>{
    return this.http.put<FunctionalUser>(this.backendHost + '/functionalUsers/'+id,user);
  }
  public specificDivisionUsers(divisionName:string):Observable<Array<FunctionalUser>> {
    return this.http.get<Array<FunctionalUser>>(this.backendHost + '/functionalUsers/'+divisionName+'/specificDivision');
}
  public searchUser(firstName:string,lastName:string,cin:string):Observable<FunctionalUser> {
    return this.http.get<FunctionalUser>(this.backendHost + '/users/search?firstName='+firstName+'&lastName='+lastName+'&cin='+cin);
  }
}
