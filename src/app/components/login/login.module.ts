import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginRoutingModule } from './login-routing.module';
import { LoginComponent } from './login.component';
import { AngularMaterialModule } from '../../angular-material.module';
// src/app/angular-material.module
import { ReactiveFormsModule } from '@angular/forms';
import { QCommonModule } from '../q-common/q-common.module';
import { ForgotPasswordComponent } from './forgotPassword/forgotPassword.component';

import { LoginHeaderComponent } from './loginHeader/loginHeader.component';
import { RegistrationformComponent } from './registrationform/registrationform.component';
import { ChangePasswordComponent } from './changePassword/changePassword.component';
import {HideEmailPipe} from '../../services/hideEmail.pipe'
import { ApplicationStatusComponent } from './application-status/application-status.component';



@NgModule({
  declarations: [
    LoginComponent,
    ForgotPasswordComponent,
    RegistrationformComponent,
    LoginHeaderComponent,
    ChangePasswordComponent,
    HideEmailPipe,
    ApplicationStatusComponent
  ],
  imports: [
    CommonModule,
    LoginRoutingModule,
    AngularMaterialModule,
    ReactiveFormsModule,
    QCommonModule
  ],
  exports:[
    LoginHeaderComponent
  ]
})
export class LoginModule { }
