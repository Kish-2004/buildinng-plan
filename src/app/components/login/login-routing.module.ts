import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ForgotPasswordComponent } from './forgotPassword/forgotPassword.component';
import { LoginComponent } from './login.component';
import { RegistrationformComponent } from './registrationform/registrationform.component';
import { ChangePasswordComponent } from './changePassword/changePassword.component';
import { ApplicationStatusComponent } from './application-status/application-status.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'forgotPassword', component: ForgotPasswordComponent },
  { path: 'registration', component: RegistrationformComponent },
  { path: 'changePassword', component: ChangePasswordComponent },
  { path: 'applicationStatus', component: ApplicationStatusComponent},
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginRoutingModule { }
