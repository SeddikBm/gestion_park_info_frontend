import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {SearchMaterial} from '../../model/searchMaterial';
import {Observable} from 'rxjs';
import {Page} from '../../model/page';
import {Material} from '../../model/material';
import {Ticket} from '../../model/ticket';
import {FunctionalUser} from '../../model/customer';
import {Intervention} from '../../model/intervention';
import {TicketStats} from '../../model/ticketStats';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private backendHost = 'http://localhost:8080';
  constructor(private http:HttpClient) { }

  public createTicket(ticket:object):Observable<Ticket>{
    return this.http.post<Ticket>(this.backendHost + '/tickets',ticket);
  }
  public getTicket(ticketId:number):Observable<Ticket>{
    return this.http.get<Ticket>(this.backendHost + '/tickets/'+ticketId);
  }
  public updateTicket(id:number,ticket:object):Observable<Ticket>{
    return this.http.put<Ticket>(this.backendHost + '/tickets/'+id,ticket);
  }
  public getTicketByFunctionalUser(username:string):Observable<Ticket>{
    return this.http.get<Ticket>(this.backendHost + '/tickets/functionalUser?email=' + username);
  }
  public deleteTicket(id:number){
    return this.http.delete(this.backendHost + '/tickets/'+id+'/delete');
  }
  public closeTicketByFunctionalUser(id:number):Observable<Ticket>{
    return this.http.get<Ticket>(this.backendHost + '/tickets/'+id+'/closeByUser');
  }
  public getAllOpenTickets(page:number,size:number):Observable<Page<Ticket>>{
    return this.http.get<Page<Ticket>>(this.backendHost + '/tickets/openTickets?page='+page+'&size='+size);
  }
  public getTicketsByStatusAndTechnical(ticketStatus:string, email:string ,page:number, size:number):Observable<Page<Ticket>>{
    return this.http.get<Page<Ticket>>(this.backendHost + '/tickets/ticketByStatusAndTechnical?ticketStatus='+ticketStatus+'&email=' + email+'&page='+page+'&pageSize='+size);
  }
  public getResolvedTicketsByFunctionalUser(email:string,page:number,size:number):Observable<Page<Ticket>>{
    return this.http.get<Page<Ticket>>(this.backendHost + '/tickets/resolvedTicketsByFunctionalUser?email=' + email+'&page='+page+'&pageSize='+size);
  }
  public addIntervention(ticketId:number,technicianId:number):Observable<Intervention>{
    return this.http.get<Intervention>(this.backendHost + '/tickets/'+ticketId+'/intervention?technicianId=' + technicianId);
  }
  public closeTicket(ticketId:number,intervention:object):Observable<Intervention>{
    return this.http.post<Intervention>(this.backendHost + '/tickets/'+ticketId+'/close',intervention);
  }
  public exportTicketPdf(ticketId: number):Observable<Blob> {
    return this.http.get(this.backendHost + '/tickets/'+ticketId+'/export/pdf', { responseType: 'blob' });
  }
  public getTicketByDivisionName(divisionName:string,page:number, size:number):Observable<Page<Ticket>> {
    return this.http.get<Page<Ticket>>(this.backendHost + '/tickets/div?divisionName='+divisionName+'&page='+page+'&pageSize='+size);
  }
  public getTicketStatus():Observable<Array<string>> {
    return this.http.get<Array<string>>(this.backendHost + '/tickets/status');
  }
  public searchTicket(searchCriteria:object,page:number,size:number):Observable<Page<Ticket>>{
    return this.http.post<Page<Ticket>>(this.backendHost + '/tickets/search?page='+page+'&size='+size,searchCriteria);
  }
  public addDescriptionToClosedTicket(ticketId:number,description:string):Observable<any>{
    return this.http.post(this.backendHost + '/tickets/'+ticketId+'/addDescription?description=',description);
  }
  public ticketStats():Observable<TicketStats>{
    return this.http.get<TicketStats>(this.backendHost + '/tickets/stats');
  }
}
