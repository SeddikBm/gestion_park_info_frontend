import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from '../services/auth.service';

export const authenticationGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  if(authService.isAuthenticated) {
    return true;
  }else {
    inject(Router).navigateByUrl('/login');
    return false;
  }
};
