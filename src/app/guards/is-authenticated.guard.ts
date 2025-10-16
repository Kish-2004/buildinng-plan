import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { AuthService } from '../auth.service';
@Injectable({
  providedIn: 'root'
})
export class IsAuthenticatedGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {

  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    console.log("in IsAuthenticatedGuard this.authService.isLoggedIn", this.authService.isLoggedIn);

    return this.authService.isLoggedIn.pipe(
      tap(userData => {
        if (!userData) {
          console.log("user is not logged in");
          this.router.navigate(['login'])
        }
      })
    );
  }

}
