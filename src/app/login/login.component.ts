import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {AuthService} from '../services/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{

  @Input() mode: 'login' | 'register' | 'forget-password'= 'login';
  showPassword = false;
  authForm!: FormGroup;
  errorMessage: any;

  constructor(private fb: FormBuilder,private authService: AuthService) {
  }

  ngOnInit(): void {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      passwordConfirmation: ['']
    }, { validators: this.passwordMatchValidator});
  }

  passwordMatchValidator(form: FormGroup):any {
    if (form.get('passwordConfirmation')?.value && form.get('password')?.value !== form.get('passwordConfirmation')?.value) {
      form.get('passwordConfirmation')?.setErrors({ mismatch: true });
    } else {
      return null;
    }
  }


  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  handleLogin() {
    const payload = {
      email: this.authForm.value.email,
      password: this.authForm.value.password,
    };


    this.authService.login(payload).subscribe({
      next: result => {
        console.log(result);
        this.authService.loadProfile(result);
        this.authService.redirectAfterLogin();
      },
      error: err => {
        if (err.status === 404) {
          this.errorMessage = "Utilisateur non trouvé";
        } else if (err.status === 401) {
          this.errorMessage = "Mot de passe incorrect";
        } else if (err.status === 403) {
          this.errorMessage = "Compte inactif. Veuillez d'abord créer votre compte.";
        } else {
          this.errorMessage = "Erreur inconnue. Veuillez réessayer.";
        }
      }
    });
  }

  handleActivation() {
    this.authService.activate(this.authForm.value).subscribe({
      next: result => {
          console.log(result);
          this.mode="login";
      },
      error: err => {
        this.errorMessage = err.error?.message || err.error || "Erreur lors de l'activation";
      }
    });
  }

  handleForgetPassword() {
    this.authService.forgetPassword(this.authForm.value).subscribe({
      next: result => {
        console.log(result);
        this.mode="login";
      },
      error: err => {
        this.errorMessage = err.error?.message ;
      }
    });
  }

  toggleMode(event: Event, targetMode: 'login' | 'register' | 'forget-password') {
    event.preventDefault();
    this.mode = targetMode;
    this.errorMessage = "";
  }
}

