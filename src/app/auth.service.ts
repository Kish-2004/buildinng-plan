import { Injectable } from '@angular/core';
import { McdService } from './services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import jwt_decode from "jwt-decode";
import { SharedVariablesService } from './services/sharedVariables.service';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _isLoggedIn = new BehaviorSubject<boolean>(false);
  // private _isAcriveUser = new BehaviorSubject('');

  private _isMCDEmployee = new BehaviorSubject<boolean>(false);
  isLoggedIn = this._isLoggedIn.asObservable();
  isMCDEmployee = this._isMCDEmployee.asObservable();
  constructor(private service: McdService, private sharedServices:SharedVariablesService) {
    const userData: any = JSON.parse(localStorage.getItem('userData') || "{}");
    this._isLoggedIn.next(!!Object.keys(userData).length)
  }
  
  login(request: any) {
    console.log("----------in auth service request-----------:,", request);
    return this.service.postService(API_PATH.LOGIN_API, request).pipe(
      tap((response: any) => {
        if (!response.mcdApplicationUser) {          
          return
        }
        this._isLoggedIn.next(true);
        console.log("this._isLoggedIn", this._isLoggedIn)
        this._isMCDEmployee.next(!isNaN(parseFloat(response?.mcdApplicationUser?.biometricId)));
        localStorage.setItem('userData', JSON.stringify(response))

        console.log("login role", response.role)
        this.sharedServices.getUserrole.next(response.role)
        console.log("service user role",this.sharedServices.getUserrole)
        let decoded:any = jwt_decode(response.jwtToken);
        this.service._isAcriveUser.next(decoded.sub);
        // let strTime=decoded.exp;
        // let expTime=decoded.exp;
        // console.log("time convert",decoded.sub)
        // this._isAcriveUser=decoded.sub;
        // let minitus=Math.floor(diff / 1000 / 60);
        // console.log("decoded",expTime);
        
        // var jwt = nJwt.create({ id: user.id }, config.secret);
        // jwt.setExpiration(new Date().getTime() + (24*60*60*1000));
      })
    )
  }
}
