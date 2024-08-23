import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const token = localStorage.getItem('authToken');
    if (token) {
      if(this.getTokenExpiration()=='')
      {
        this.router.navigate(['/login']);
        return false;
      }
      else{
        // this.router.navigate(['/tabs/tab1']);
        return true;
        
      }
      
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
  getTokenExpiration(): string {
    const token = localStorage.getItem('authToken');
    if (token) {
      const payload: any = jwtDecode(token);
      const expiration = new Date(payload.exp / 1000);
      if(payload.exp==0)
      {
         return '';
      }
      else{
        return expiration.toLocaleString();
      }
     
    }
    return '';
  }
}
