import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {HTTP_INTERCEPTORS, HttpClientModule, provideHttpClient, withInterceptors} from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TemplateComponent } from './template/template.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { FunctionalUserComponent } from './functional-user/functional-user.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatNativeDateModule, MatOptionModule} from '@angular/material/core';
import { NewFunctionalUserComponent } from './new-functional-user/new-functional-user.component';
import { MaterialComponent } from './material/material.component';
import { NewMaterialComponent } from './new-material/new-material.component';
import { MaterialDetailsDialogComponent } from './material-details-dialog/material-details-dialog.component';
import {MatDialogModule} from '@angular/material/dialog';
import {MatTooltipModule} from '@angular/material/tooltip';
import { AssignmentModalComponent } from './assignment-modal/assignment-modal.component';
import {MatInput, MatInputModule} from '@angular/material/input';
import { ReturnStockModalComponent } from './return-stock-modal/return-stock-modal.component';
import { HistoryModalComponent } from './history-modal/history-modal.component';
import { NewTicketComponent } from './new-ticket/new-ticket.component';
import { MyTicketsComponent } from './my-tickets/my-tickets.component';
import { LoginComponent } from './login/login.component';
import {AuthService} from './services/auth.service';
import {appHttpInterceptor} from './interceptors/app-http.interceptor';
import { NotAuthorizedComponent } from './not-authorized/not-authorized.component';
import {MatChip} from '@angular/material/chips';
import { TicketDashboardComponent } from './ticket-dashboard/ticket-dashboard.component';
import { MaterialDashboardComponent } from './material-dashboard/material-dashboard.component';
import { MaterialDivisionComponent } from './material-division/material-division.component';
import {MatCard, MatCardHeader, MatCardModule} from "@angular/material/card";
import { FixTicketComponent } from './fix-ticket/fix-ticket.component';
import { TicketDetailsDialogComponent } from './ticket-details-dialog/ticket-details-dialog.component';
import {MatTab, MatTabGroup, MatTabsModule} from '@angular/material/tabs';
import {MatTableModule} from '@angular/material/table';
import { CloseTicketModalComponent } from './close-ticket-modal/close-ticket-modal.component';
import {MatDatepickerInput, MatDatepickerModule, MatDateRangeInput} from '@angular/material/datepicker';
import { TicketDivisionComponent } from './ticket-division/ticket-division.component';
import {BaseChartDirective} from 'ng2-charts';

@NgModule({
  declarations: [AppComponent, TemplateComponent, FunctionalUserComponent, NewFunctionalUserComponent, MaterialComponent, NewMaterialComponent, MaterialDetailsDialogComponent, AssignmentModalComponent, ReturnStockModalComponent, HistoryModalComponent, NewTicketComponent, MyTicketsComponent, LoginComponent, NotAuthorizedComponent, TicketDashboardComponent, MaterialDivisionComponent, FixTicketComponent, TicketDetailsDialogComponent, CloseTicketModalComponent, TicketDivisionComponent, MaterialDashboardComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatDialogModule,
    MatTooltipModule,
    MatInputModule,
    MatCardModule,
    MatTabsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    BaseChartDirective
  ],
  providers: [
    AuthService, // ton service d'auth
    provideHttpClient(
      withInterceptors([appHttpInterceptor])
    ),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
