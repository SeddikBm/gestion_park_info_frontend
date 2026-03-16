import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FunctionalUserComponent } from './functional-user/functional-user.component';
import {NewFunctionalUserComponent} from './new-functional-user/new-functional-user.component';
import {MaterialComponent} from './material/material.component';
import {NewMaterialComponent} from './new-material/new-material.component';
import {NewTicketComponent} from './new-ticket/new-ticket.component';
import {MyTicketsComponent} from './my-tickets/my-tickets.component';
import {LoginComponent} from './login/login.component';
import {TemplateComponent} from './template/template.component';
import {authenticationGuard} from './guards/authentication.guard';
import {authorizationGuard} from './guards/authorization.guard';
import {NotAuthorizedComponent} from './not-authorized/not-authorized.component';
import {MaterialDashboardComponent} from './material-dashboard/material-dashboard.component';
import {TicketDashboardComponent} from './ticket-dashboard/ticket-dashboard.component';
import {MaterialDivisionComponent} from './material-division/material-division.component';
import {FixTicketComponent} from './fix-ticket/fix-ticket.component';
import {TicketDivisionComponent} from './ticket-division/ticket-division.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '',redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'template', // template comme layout
    component: TemplateComponent, canActivate:[authenticationGuard],
    children: [
      { path: 'functionalUser', component: FunctionalUserComponent,canActivate:[authorizationGuard],data:{role:"ADMIN"}},
      { path: 'new-functionalUser', component: NewFunctionalUserComponent,canActivate:[authorizationGuard],data:{role:"ADMIN"} },
      { path: 'functionalUser/update/:id', component: NewFunctionalUserComponent,canActivate:[authorizationGuard],data:{role:"ADMIN"}},
      { path: 'material-dashboard', component: MaterialDashboardComponent,canActivate:[authorizationGuard],data:{role:["ADMIN","Administrateur_Stock"]}},
      { path: 'material', component: MaterialComponent,canActivate:[authorizationGuard],data:{role:["Administrateur_Stock","ADMIN"]}},
      { path: 'new-material', component: NewMaterialComponent,canActivate:[authorizationGuard],data:{role:["Administrateur_Stock","ADMIN"]}},
      { path: 'material/update/:id', component: NewMaterialComponent,canActivate:[authorizationGuard],data:{role:["Administrateur_Stock","ADMIN"]}},
      { path: 'ticket/update/:id', component: NewTicketComponent,canActivate:[authorizationGuard],data:{role:["Utilisateur_Simple","ADMIN","Administrateur_Stock","Responsable_Division"]}},
      { path: 'material-division', component: MaterialDivisionComponent,canActivate:[authorizationGuard],data:{role:["Responsable_Division","ADMIN"]}},
      { path: 'ticket-division', component: TicketDivisionComponent,canActivate:[authorizationGuard],data:{role:["Responsable_Division","ADMIN"]}},
      { path: 'myTickets', component: MyTicketsComponent,canActivate:[authorizationGuard],data:{role:["Utilisateur_Simple","ADMIN","Administrateur_Stock","Responsable_Division"]}},
      { path: 'ticket-dashboard', component: TicketDashboardComponent,canActivate:[authorizationGuard],data:{role:["ADMIN","Administrateur_Réseau"]}},
      { path: 'new-ticket', component: NewTicketComponent,canActivate:[authorizationGuard],data:{role:["Utilisateur_Simple","ADMIN","Administrateur_Stock","Responsable_Division"]}},
      { path: 'fix-ticket', component: FixTicketComponent,canActivate:[authorizationGuard],data:{role:["Administrateur_Réseau","ADMIN"]}},
      { path: 'not-authorized', component: NotAuthorizedComponent}
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
