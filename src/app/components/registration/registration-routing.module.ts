import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentComponent } from './payment/payment.component';
import { RegistrationPaymentSuccessComponent } from './registration-payment-success/registration-payment-success.component';
import { RegistrationComponent } from './registration.component';
import { ResponseRegistrationPaymentComponent } from './response-registration-payment/response-registration-payment.component';
import { ViewRegistrationDetailsComponent } from './view-registration-details/view-registration-details.component';
import { StatusComponent } from './status/status.component';

const routes: Routes = [
  { path: '', component: RegistrationComponent },
  { path: 'payment', component: PaymentComponent },
  { path: 'response', component: ResponseRegistrationPaymentComponent },
  { path: 'user-registration/AES/response', component: ResponseRegistrationPaymentComponent},
  { path: 'payment/:success', component: RegistrationPaymentSuccessComponent },
  
  
  
  { path: 'view', component: ViewRegistrationDetailsComponent },
  { path: 'view/:id', component: ViewRegistrationDetailsComponent },
  // { path: 'status/:statusType', component: StatusComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegistrationRoutingModule { }
