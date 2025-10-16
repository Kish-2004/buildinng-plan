import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { ignoreElements, Observable, tap } from 'rxjs';
import { AuthService } from './auth.service';
@Injectable({
  providedIn: 'root'
})
export class IsAuthenticatedGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router){

  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    console.log("in IsAuthenticatedGuard this.authService.isLoggedIn", this.authService.isLoggedIn);
    
    return this.authService.isLoggedIn.pipe(
      tap(userData=>{
        if(!userData){
          console.log("user is not logged in");
          this.router.navigate(['login'])
        }
      })
    );
  }
  
} 
// {
// return this.authService.isLoggedIn.pipe(
//   tap(userData=>{
//     if(!userData){
//       console.log("user is not logged in");
//       this.router.navigate(['login'])
//     }
//   })
// );
// }}
//  let num = empressio.find( (num)=>num==="santosh");
//   let sum = numblist.reduce((acc, rec) => acc+recc);
//   const enum color{ red, blue, ehite};
//   function sum(nub1 ):string
//   {
//       sum indexedDB= let cto Infinity
//       const sub= (num:number, num2:number): number => num-num2;
//       const multi = function( num:number , num2: number): number{
//         return num+ num2;

//       }
//        function add ( num1: number, num2 :number, num3?: number): number{
//         return num3? num1 +num2+num3: num1+ num2;
//        }
//        function add2( num1: number, num2 :number, ...num3: number[]){
//        // console.log( add2(num, num2,...num3)); 
        
//          function generic<Type>( num:Type[] , num2:Type[]){
//           return  new Array<Type>().concat();
          
          
//          }


//   }