import {Component, OnInit} from '@angular/core';
import {Ticket} from '../../model/ticket';
import {AuthService} from '../services/auth.service';
import {TicketService} from '../services/ticket.service';
import {FunctionalUserService} from '../services/functional-user.service';
import {MatDialog} from '@angular/material/dialog';
import {TicketDetailsDialogComponent} from '../ticket-details-dialog/ticket-details-dialog.component';
import {CloseTicketModalComponent} from '../close-ticket-modal/close-ticket-modal.component';
import {FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-ticket-division',
  standalone: false,
  templateUrl: './ticket-division.component.html',
  styleUrl: './ticket-division.component.css'
})
export class TicketDivisionComponent implements OnInit{

  tickets: Ticket[] = [];
  ticketFormGroup!: FormGroup;
  isLoading = true;
  errorMessage = '';
  divisionName!:string;
  ticketStatus!:string[];
  functionalUserPhone!:string;

  currentPage = 0;
  pageSize = 9;
  totalPages = 0;
  totalTickets = 0;

  constructor(
    private authService: AuthService,
    private ticketService: TicketService,
    private functionalUserService: FunctionalUserService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadTickets();
    this.ticketService.getTicketStatus().subscribe({
      next: response => {
        this.ticketStatus = response;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = error;
        this.isLoading = false;
        console.log("failed to load ticket Status",error);
      }
    })
  }

  initForm(): void {
    this.ticketFormGroup = this.fb.group({
      subject: [''],
      description: [''],
      creationDateFrom: [''],
      creationDateTo: [''],
      closingDateFrom: [''],
      closingDateTo: [''],
      acquisitionDateTo: [''],
      status: [''],
      functionalUserFullName: ['']
    });
  }

  loadTickets(): void {
    this.functionalUserService.getFunctionalUserByEmail(this.authService.userName).subscribe({
      next:(data)=>{
        this.divisionName = data.divisionName;
        this.functionalUserPhone=data.phone;
        this.ticketService.getTicketByDivisionName(data.divisionName,this.currentPage,this.pageSize).subscribe({
          next:(data)=>{
            this.totalPages = data.totalPages;
            this.tickets=data.content;
            this.totalTickets=data.totalElements;
            this.isLoading=false;
          },
          error:(err)=>{
            this.errorMessage = err.message;
            console.log('failed to load tickets',err);
            this.isLoading=false;
          }
        })
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.message;
        console.log("failed to load functionalUser",error)
      }
    })
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadTickets();
    }
  }


  openTicketDetails(ticket: Ticket): void {
    this.dialog.open(TicketDetailsDialogComponent, {
      data: ticket,
      width: '90%',
      maxWidth: '700px',
      panelClass: 'custom-dialog'
    });
  }

  onSearch() {
    let searchValue = this.ticketFormGroup.value;
    if (searchValue.status === '') {
      searchValue.status = null;
    }
    const payload={
      ...searchValue,
      divisionName: this.divisionName
    }
    console.log(payload);
    this.ticketService.searchTicket(payload,this.currentPage,this.pageSize).subscribe({
      next:(data)=>{
        this.totalPages = data.totalPages;
        this.totalTickets=data.totalElements;
        this.tickets=data.content;
        this.isLoading = false;
        this.functionalUserService.getFunctionalUserByEmail(this.authService.userName).subscribe({
          next:(data)=>{
            this.isLoading = false;
            this.functionalUserPhone=data.phone;
          },
            error:(err)=>{
              this.isLoading = false;
              this.errorMessage = err.message;
              console.log('failed to load functionalUser phone number',err);
            }
        })
      },
      error:(err)=>{
        this.errorMessage = err.message;
        console.log('failed to search tickets',err);
        this.isLoading = false;
      }
    })
  }

  reset() {
    this.ticketFormGroup.reset();
    this.loadTickets();
  }
}
