import { HttpInterceptorFn } from '@angular/common/http';
import {inject} from '@angular/core';
import {AuthService} from '../services/auth.service';
import {catchError, throwError} from 'rxjs';

const excludedUrls = ['/auth/login', '/auth/activate','/auth/forgot-password'];
export const appHttpInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.accessToken;
  if (!excludedUrls.some(url => req.url.endsWith(url))) {
    let request = req.clone({
      headers:req.headers.set('Authorization', 'Bearer ' + token)
    });
    return next(request);
  }else{
    return next(req);
  }

};
