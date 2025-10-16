import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { AuthService } from '../auth.service';
@Injectable({
  providedIn: 'root'
})
export class McdGuardGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {

  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    let userType = route.data['role'];

    return this.authService.isMCDEmployee.pipe(
      tap(isMCDEmployee => {
        console.log("isMCDEmployee", isMCDEmployee);
        console.log("userType", userType);

        if (isMCDEmployee && userType === 'CLIENT') {
          console.log("user is not a client");
          this.router.navigate(['main/department']);
        }
        return true
      })

    );
  }
}
