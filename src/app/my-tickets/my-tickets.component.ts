import { Component } from '@angular/core';
import {Ticket} from '../../model/ticket';

@Component({
  selector: 'app-my-tickets',
  standalone: false,
  templateUrl: './my-tickets.component.html',
  styleUrl: './my-tickets.component.css'
})
export class MyTicketsComponent {
  tickets: Ticket[] = []; // à remplir depuis le backend
  showInterventions: { [key: number]: boolean } = {};
  showArchive = false;

  // Exemple simple, à adapter
  get filteredTickets() {
    const now = new Date();
    const THIRTY_DAYS = 1000 * 60 * 60 * 24 * 30;

    if (this.showArchive) {
      // tickets résolus il y a plus de 30 jours
      return this.tickets.filter(
        (t) =>
          t.status === 'RESOLVED' &&
          t.closingDate &&
          now.getTime() - new Date(t.closingDate).getTime() > THIRTY_DAYS
      );
    } else {
      // tickets ouverts, en progression ou résolus récemment
      return this.tickets.filter(
        (t) =>
          t.status !== 'RESOLVED' ||
          (t.closingDate &&
            now.getTime() - new Date(t.closingDate).getTime() <= THIRTY_DAYS)
      );
    }
  }

  getMaterialImageUrl(inventoryNumber: string): string {
    // TODO: remplacer par l’url correcte depuis backend / stockage
    return `/assets/material-images/${inventoryNumber}.jpg`;
  }

  toggleInterventions(id: number) {
    this.showInterventions[id] = !this.showInterventions[id];
  }

  onAddTicket() {
    // ouvrir modal ou naviguer vers formulaire ajout
    console.log('Ajouter ticket');
  }

  onEditTicket(ticket: Ticket) {
    // ouvrir modal ou route édition
    console.log('Modifier ticket', ticket);
  }

  toggleArchive() {
    this.showArchive = !this.showArchive;
  }

}
