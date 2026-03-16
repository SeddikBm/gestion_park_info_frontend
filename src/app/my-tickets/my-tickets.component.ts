import { Component } from '@angular/core';
import {Ticket} from '../../model/ticket';
import {TicketService} from '../services/ticket.service';
import {AuthService} from '../services/auth.service';
import {FunctionalUserService} from '../services/functional-user.service';
import {Material} from '../../model/material';
import {map} from 'rxjs';
import {MatSnackBar} from '@angular/material/snack-bar';
@Component({
  selector: 'app-my-tickets',
  standalone: false,
  templateUrl: './my-tickets.component.html',
  styleUrl: './my-tickets.component.css'
})
export class MyTicketsComponent {
  ticket!: any;
  isLoading = true;

  constructor(private ticketService: TicketService,
              private authService: AuthService) {}

  ngOnInit(): void {
    this.loadTicket();
  }

  loadTicket() {
        this.ticketService.getTicketByFunctionalUser(this.authService.userName).subscribe({
          next: res => {
            console.log(res);
            this.ticket =res;
            setTimeout(() => {
              this.isLoading = false;
            }, 100);
          },
          error: error => {
            console.log(error)
              this.isLoading = false;
          }
        });
  }
  handleClose(ticketId: number): void {
    this.ticketService.closeTicketByFunctionalUser(ticketId).subscribe({
      next: () => {
        this.ticket.status = 'RÉSOLU';
        setTimeout(() => {
          this.ticket = null;
        }, 1000);
      },
      error: (err) => {
        console.error('Erreur lors de la fermeture du ticket:', err);
        this.isLoading = false;
      }
    });
  }
  handleDeleteTicket(ticketId:number) {
    let message = confirm('voulez vous supprimer ce Ticket ?');
    if (message) {
      this.ticketService.deleteTicket(ticketId).subscribe({
        next: (res) => {
          console.log("deleted ticket", res);
          this.ticket=null;
          this.isLoading = false;
        },
        error: (err) => {
        console.log("failed to close ticket",err);
          this.isLoading = false;
      }
      });
    }
  }
}
