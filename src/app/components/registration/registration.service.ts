import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
   resigistrationBaseUrl: any = environment.basePathRelease;
  constructor(private http: HttpClient) { }
  paymentStatusCode:any
  public getPaymentStatus(){
     return this.paymentStatusCode;
  }
  public setPaymentStatus(paymentStatusCode:any){
    this.paymentStatusCode=paymentStatusCode;
  }
  postSERegReferBack(url: any,data:any): Observable<any>{
    return this.http.post(this.resigistrationBaseUrl+url,data);
  }
}
