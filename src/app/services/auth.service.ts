import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {jwtDecode} from 'jwt-decode';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isAuthenticated: boolean=false;
  userName: any;
  role:any;
  accessToken!:any;
  private backendHost = 'http://localhost:8080';

  constructor(private http: HttpClient,private router: Router) {}

  public login(loginInfo:object) {
    return this.http.post(this.backendHost+'/auth/login', loginInfo)
  }
  public activate(activateInfo:object) {
    return this.http.post(this.backendHost+'/auth/activate', activateInfo)
  }
  public forgetPassword(forgetInfo:object) {
    return this.http.post(this.backendHost+'/auth/forgot-password', forgetInfo)
  }

  public loadProfile(data:any){
    this.isAuthenticated = true;
    this.accessToken=data["access-token"];
    let decodedJwt:any = jwtDecode(this.accessToken);
    this.userName = decodedJwt.sub;
    this.role = decodedJwt.scope;
    window.localStorage.setItem('jwt-token', this.accessToken);
    const exp = decodedJwt.exp * 1000;
    const now = Date.now();
    if (exp < now) {
      console.warn("⚠️ Token déjà expiré");
      this.logout();
    } else {
      const timeout = exp - now;
      setTimeout(() => {
        console.warn("⚠️ Token expiré → logout automatique");
        this.logout();
      }, timeout);
    }
  }

  logout() {
    this.isAuthenticated = false;
    this.accessToken=undefined;
    this.userName=undefined;
    this.role=undefined;
    window.localStorage.removeItem('jwt-token');
    this.router.navigateByUrl('/login');

  }
  redirectAfterLogin() {
    if (this.role.includes('Responsable_Division')) {
      this.router.navigateByUrl('/template/material-division');
    } else if (this.role.includes('Utilisateur_Simple')) {
      this.router.navigateByUrl('/template/myTickets');
    } else if (this.role.includes('Administrateur_Réseau')) {
      this.router.navigateByUrl('/template/ticket-dashboard');
    } else if (this.role.includes('Administrateur_Stock')) {
      this.router.navigateByUrl('/template/material-dashboard');
    } else if (this.role.includes('ADMIN')) {
      this.router.navigateByUrl('/template/functionalUser');
    } else {
      this.router.navigateByUrl('/template/not-authorized');
    }
  }
  loadJwtTokenFromLocalStorage() {
    let token = window.localStorage.getItem('jwt-token');
    if (token) {
      this.loadProfile({"access-token": token});
    }
  }
}
