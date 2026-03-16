import { Component } from '@angular/core';
import {AuthService} from '../services/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-template',
  standalone: false,
  templateUrl: './template.component.html',
  styleUrl: './template.component.css'
})
export class TemplateComponent {
  constructor(public authService: AuthService) {
  }
  handleLogout() {
    this.authService.logout();
  }

  redirectToHomePage() {
    this.authService.redirectAfterLogin();
  }
}
