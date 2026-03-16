import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from '../services/auth.service';

export const authorizationGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const allowedRoles = route.data?.['role'] as Array<string>;

  if (!allowedRoles) return true;

  if (allowedRoles.includes(authService.role)) {
    return true;
  } else {
    inject(Router).navigateByUrl('/template/not-authorized');
    return false;
  }
};
