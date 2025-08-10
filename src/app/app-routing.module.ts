import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FunctionalUserComponent } from './functional-user/functional-user.component';
import {NewFunctionalUserComponent} from './new-functional-user/new-functional-user.component';
import {MaterialComponent} from './material/material.component';
import {NewMaterialComponent} from './new-material/new-material.component';
import {NewTicketComponent} from './new-ticket/new-ticket.component';
import {MyTicketsComponent} from './my-tickets/my-tickets.component';

export const routes: Routes = [
  { path: 'functionalUser', component: FunctionalUserComponent },
  { path: 'new-functionalUser', component: NewFunctionalUserComponent},
  { path: 'functionalUser/update/:id', component: NewFunctionalUserComponent},
  { path: 'material', component: MaterialComponent},
  { path: 'new-material', component: NewMaterialComponent},
  { path: 'material/update/:id', component: NewMaterialComponent},
  { path: 'new-ticket', component: NewTicketComponent},
  { path: 'myTickets', component: MyTicketsComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
