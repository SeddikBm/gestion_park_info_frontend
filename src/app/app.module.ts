import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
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
import {MatOptionModule} from '@angular/material/core';
import { NewFunctionalUserComponent } from './new-functional-user/new-functional-user.component';
import { MaterialComponent } from './material/material.component';
import { NewMaterialComponent } from './new-material/new-material.component';
import { MaterialDetailsDialogComponent } from './material-details-dialog/material-details-dialog.component';
import {MatDialogModule} from '@angular/material/dialog';
import {MatTooltipModule} from '@angular/material/tooltip';
import { AssignmentModalComponent } from './assignment-modal/assignment-modal.component';
import {MatInput} from '@angular/material/input';
import { ReturnStockModalComponent } from './return-stock-modal/return-stock-modal.component';
import { HistoryModalComponent } from './history-modal/history-modal.component';
import { NewTicketComponent } from './new-ticket/new-ticket.component';
import { MyTicketsComponent } from './my-tickets/my-tickets.component';

@NgModule({
  declarations: [AppComponent, TemplateComponent, FunctionalUserComponent, NewFunctionalUserComponent, MaterialComponent, NewMaterialComponent, MaterialDetailsDialogComponent, AssignmentModalComponent, ReturnStockModalComponent, HistoryModalComponent, NewTicketComponent, MyTicketsComponent],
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
    MatInput,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
