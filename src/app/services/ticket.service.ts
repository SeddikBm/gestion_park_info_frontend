import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {SearchMaterial} from '../../model/searchMaterial';
import {Observable} from 'rxjs';
import {Page} from '../../model/page';
import {Material} from '../../model/material';
import {Ticket} from '../../model/ticket';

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


}
