import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FireNOCComponent } from './fire-noc/fire-noc.component';
import { FireNOCViewComponent } from './fire-noc-view/fire-noc-view.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { FireNOCRoutingModule } from './fire-noc-routing.module';
import { MatSelectFilterModule } from 'mat-select-filter';
import { FireNocPaymentComponent } from './fire-noc-payment/fire-noc-payment.component';
import { FireNocPaymentFormComponent } from './fire-noc-payment-form/fire-noc-payment-form.component';
import { FireNocPaymentSuccessComponent } from './fire-noc-payment-success/fire-noc-payment-success.component';
import { FireNocPaymentResponseComponent } from './fire-noc-payment-response/fire-noc-payment-response.component';
import { FireNocDashboardComponent } from './fire-noc-dashboard/fire-noc-dashboard.component';
import { FireNocPdfGenerationComponent } from './fire-noc-pdf-generation/fire-noc-pdf-generation.component';



@NgModule({
  declarations: [
    FireNOCComponent,
    FireNOCViewComponent,
    FireNocPaymentComponent,
    FireNocPaymentFormComponent,
    FireNocPaymentSuccessComponent,
    FireNocPaymentResponseComponent,
    FireNocDashboardComponent,
    FireNocPdfGenerationComponent
  ],
  imports: [
    CommonModule,
    AngularMaterialModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    FireNOCRoutingModule,
    MatSelectFilterModule,
  ],
  exports:[
    FireNOCComponent
  ]
})
export class FireNOCModule { }
