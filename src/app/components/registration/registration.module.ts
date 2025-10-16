import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RegistrationRoutingModule } from './registration-routing.module';
import { RegistrationComponent } from './registration.component';

import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { PaymentComponent } from './payment/payment.component';
import { LoginModule } from "../login/login.module";
import { ViewRegistrationDetailsComponent } from './view-registration-details/view-registration-details.component';
import { SERegistrationDashboardComponent } from './se-registration-dashboard/se-registration-dashboard.component';
import { RegistrationPaymentFormComponent } from './registration-payment-form/registration-payment-form.component';
import { ResponseRegistrationPaymentComponent } from './response-registration-payment/response-registration-payment.component';
import { RegistrationPaymentSuccessComponent } from './registration-payment-success/registration-payment-success.component';
import { AlertComponent } from './alert/alert.component';
import { StatusComponent } from './status/status.component';
import { RenewalRegistrationComponent } from './renewal-registration/renewal-registration.component';
import { EUndertakingComponent } from './e-undertaking/e-undertaking.component';
import { IndemnityBondComponent } from './indemnity-bond/indemnity-bond.component';
import { EUndertakingRenewalComponent } from './e-undertaking-renewal/e-undertaking-renewal.component';
import { RenewalRegistrationDashboardComponent } from './renewal-registration-dashboard/renewal-registration-dashboard.component';
import { DsLetterPopupComponent } from './ds-letter-popup/ds-letter-popup.component';



@NgModule({
    declarations: [
        RegistrationComponent,
        PaymentComponent,
        ViewRegistrationDetailsComponent,
        SERegistrationDashboardComponent,
        RegistrationPaymentFormComponent,
        ResponseRegistrationPaymentComponent,
        RegistrationPaymentSuccessComponent,
        AlertComponent,
        StatusComponent,
        RenewalRegistrationComponent,
        EUndertakingComponent,
        IndemnityBondComponent,
        EUndertakingRenewalComponent,
        RenewalRegistrationDashboardComponent,
        DsLetterPopupComponent,
        
    ],
    imports: [
        RegistrationRoutingModule,
        CommonModule,
        AngularMaterialModule,
        QCommonModule,
        FormsModule,
        ReactiveFormsModule,
        SharedModulesModule,
        LoginModule,
        
    ]
})
export class RegistrationModule { }
