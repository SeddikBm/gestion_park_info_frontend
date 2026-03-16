import {Component, OnInit} from '@angular/core';
import {AuthService} from '../services/auth.service';
import {TicketService} from '../services/ticket.service';
import {FunctionalUserService} from '../services/functional-user.service';
import {MatDialog} from '@angular/material/dialog';
import {Ticket} from '../../model/ticket';
import {TicketDetailsDialogComponent} from '../ticket-details-dialog/ticket-details-dialog.component';
import {FunctionalUser} from '../../model/customer';
import {CloseTicketModalComponent} from '../close-ticket-modal/close-ticket-modal.component';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-fix-ticket',
  standalone: false,
  templateUrl: './fix-ticket.component.html',
  styleUrl: './fix-ticket.component.css'
})
export class FixTicketComponent implements OnInit {

  openTickets: Ticket[] = [];
  inProgressTickets: Ticket[] = [];
  closedTickets: Ticket[] = [];
  closedTicketsByUser: Ticket[] = [];
  searchTickets: Ticket[] | null = null;

  ticketFormGroup!: FormGroup;
  divisionNames!: string[];
  functionalUsersFullNames!: string[];

  isLoading = true;
  activeTab = 'open';
  activeTabTitle = '';
  activeTabIcon = '';
  activeTabBgColor = '';
  tabIndex = 0;
  errorMessage = '';

  currentPage = 0;
  pageSize = 9;
  totalPages = 0;
  totalTickets = 0;

  constructor(
    private authService: AuthService,
    private ticketService: TicketService,
    private functionalUserService: FunctionalUserService,
    private dialog: MatDialog,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.ticketFormGroup=this.fb.group({
      functionalUserFullName: [''],
      divisionName: ['',Validators.required]
    })
    this.setActiveTab(this.tabIndex);
    this.loadTickets(this.activeTab);
    this.loadTicketFormData();
  }
  loadTicketFormData(): void {
    this.functionalUserService.getDivisionsName().subscribe({
      next: (data) => {
        this.divisionNames = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message;
        console.log("failed to load division names",error);
        this.isLoading = false;
      },
    });


    this.ticketFormGroup.get("divisionName")?.valueChanges.subscribe({
      next: (division)=>{
        this.functionalUserService.specificDivisionUsers(division).subscribe({
          next: (data) => {
            this.functionalUsersFullNames = data.map((user: any) => user.firstName + " " + user.lastName);
            this.isLoading = false;
          },
          error: (error) => console.log("failed to load functional users",error)
        });
      },
      error: (error) => {
        console.log("failed to change the name of a division",error);
        this.isLoading = false;
      }
    });
  }

  /** Met à jour l'onglet actif dynamiquement */
  setActiveTab(index: number): void {
    const tabsConfig = [
      { key: 'open', title: 'Tickets Ouverts', icon: 'bi-folder2-open',bgColor: 'bg-danger' },
      { key: 'inProgress', title: 'Tickets En Cours', icon: 'bi-hourglass-split',bgColor: 'bg-secondary' },
      { key: 'closed', title: 'Tickets Fermés', icon: 'bi-check-circle-fill',bgColor: 'bg-success' },
      { key: 'closedByUser', title: 'Fermés par Utilisateur', icon: 'bi-person-check',bgColor: 'bg-primary' },
      { key: 'search', title: 'Rechercher', icon: 'bi-search',bgColor: 'bg-info' }
    ];
    const selectedTab = tabsConfig[index];
    this.activeTab = selectedTab.key;
    this.activeTabTitle = selectedTab.title;
    this.activeTabIcon = selectedTab.icon;
    this.activeTabBgColor = selectedTab.bgColor;
  }

  /** Gestion du changement d'onglet via UI */
  onTabChange(event: any): void {
    this.tabIndex = event.index;
    this.setActiveTab(this.tabIndex);
    this.currentPage = 0; // reset pagination à chaque changement d'onglet
    this.totalPages=0;
    this.totalTickets=0;
    this.loadTickets(this.activeTab);
  }

  /** Chargement des tickets selon le type d'onglet */
  loadTickets(status: string): void {
    this.isLoading = true;

    let request$;

    switch (status) {
      case 'open':
        request$ = this.ticketService.getAllOpenTickets(this.currentPage, this.pageSize);
        break;

      case 'inProgress':
        request$ = this.ticketService.getTicketsByStatusAndTechnical(
          'EN_COURS',
          this.authService.userName,
          this.currentPage,
          this.pageSize
        );
        break;

      case 'closed':
        request$ = this.ticketService.getTicketsByStatusAndTechnical(
          'RÉSOLU',
          this.authService.userName,
          this.currentPage,
          this.pageSize
        );
        break;

      case 'closedByUser':
        request$ = this.ticketService.getResolvedTicketsByFunctionalUser(
          this.authService.userName,
          this.currentPage,
          this.pageSize
        );
        break;

      default:
        this.isLoading = false;
        return;
    }

    request$.subscribe({
      next: (data: any) => {
        this.totalPages = data.totalPages;
        this.totalTickets = data.totalElements;

        if (status === 'open') this.openTickets = data.content;
        if (status === 'inProgress') this.inProgressTickets = data.content;
        if (status === 'closed') this.closedTickets = data.content;
        if (status === 'closedByUser') this.closedTicketsByUser = data.content;

        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load tickets:', error);
        this.errorMessage = error.message;
        this.isLoading = false;
      }
    });
  }

  /** Gestion de la pagination */
  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      if (this.activeTab === 'search') {
        this.handleSearchTickets();
      } else {
        this.loadTickets(this.activeTab);
      }
    }
  }

  /** Affiche les détails du ticket */
  openTicketDetails(ticket: Ticket): void {
    this.dialog.open(TicketDetailsDialogComponent, {
      data: ticket,
      width: '90%',
      maxWidth: '700px',
      panelClass: 'custom-dialog'
    });
  }

  /** Associer une intervention */
  handleIntervention(ticketId: number): void {
    this.isLoading = true;
    this.functionalUserService.getFunctionalUserByEmail(this.authService.userName).subscribe({
      next: (technician) => {
        this.ticketService.addIntervention(ticketId, technician.id).subscribe({
          next: () => {
            this.loadTickets(this.activeTab);
            this.isLoading = false;
          },
          error: (error) => {
            console.error('Erreur intervention:', error);
            this.errorMessage = error.message;
            this.isLoading = false;
          }
        });
      },
      error: (error) => {
        console.error('Erreur utilisateur fonctionnel:', error);
        this.errorMessage = error.message;
        this.isLoading = false;
      }
    });
  }

  openCloseModal(ticket: Ticket) {
    const dialogRef=this.dialog.open(CloseTicketModalComponent, {
      data: {
        ticket,
        mode: 'close'
      },
      maxWidth: '500px',
      panelClass: 'custom-dialog'
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
      if (result === true) {
        this.loadTickets(this.activeTab);
      }
    });
  }
  openAddDescriptionModal(ticket: Ticket) {
    const dialogRef=this.dialog.open(CloseTicketModalComponent, {
      data: {
        ticket,
        mode: 'addDescription'
      },
      maxWidth: '500px',
      panelClass: 'custom-dialog'
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
      if (result === true) {
        this.loadTickets(this.activeTab);
      }
    });
  }

  handleSearchTickets(): void {
    const ticket = this.ticketFormGroup.value;
    const payload={
      ...ticket,
      subject:"",
      description:"",
      creationDateFrom:"",
      creationDateTo:"",
      closingDateFrom:"",
      closingDateTo:"",
      status:null,
    }
    console.log(payload);
    this.ticketService.searchTicket(ticket,this.currentPage,this.pageSize).subscribe({
      next:(data)=>{
        console.log(data);
        this.totalPages = data.totalPages;
        this.totalTickets=data.totalElements;
        this.searchTickets=data.content;
        this.isLoading = false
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
    this.searchTickets=null;
    this.totalTickets=0;
    this.totalPages=0;
  }
  handleExportTicket(id: number) {
    this.ticketService.exportTicketPdf(id).subscribe((pdfBlob) => {
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'affectation.pdf';
      // window.open(url);
      link.click();
    });
  }

}
