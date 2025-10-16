import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CompletionCertificateRoutingModule } from './completion-certificate-routing.module';
import { CompletionCertificateComponent } from './completion-certificate.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { QCommonModule } from '../q-common/q-common.module';
import { DashboardModule } from '../dashboard/dashboard.module';
import { SanctionBuildingPlanModule } from '../dashboard/sanction-building-plan/sanction-building-plan.module';
import { Upto500BuildingPlanModule } from '../dashboard/upto-500-building-plan/upto-500-building-plan.module';
import { CompletionDetailsIdComponent } from './completion-details-id/completion-details-id.component';
import { CompletionReferBackComponent } from './completion-refer-back/completion-refer-back.component';
import { CompletionFullFormViewComponent } from './completion-full-form-view/completion-full-form-view.component';
import { CompletionReferBackSubmitComponent } from './completion-refer-back-submit/completion-refer-back-submit.component';
import { CompletionReferScdComponent } from './completion-refer-scd/completion-refer-scd.component';
import { CompletionSanctionComponent } from './completion-sanction/completion-sanction.component';
import { ReleasePageComponent } from '../common-components/release-page/release-page.component';
import { CompletionReleaseComponent } from './completion-release/completion-release.component';
import { CompletionPermitFeeComponent } from './completionPermitFee/completionPermitFee.component';
import { CompletionDocumnetReferbackComponent } from './completion-documnet-referback/completion-documnet-referback.component';




@NgModule({
  declarations: [
    CompletionCertificateComponent,
    CompletionDetailsIdComponent,
    CompletionReferBackComponent,
    CompletionFullFormViewComponent,
    CompletionReferBackSubmitComponent,
    CompletionReferScdComponent,
    CompletionSanctionComponent,
    CompletionReleaseComponent,
    CompletionPermitFeeComponent,
    CompletionDocumnetReferbackComponent


    
  ],
imports: [
    CommonModule,
    CompletionCertificateRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    DashboardModule,
    SanctionBuildingPlanModule,
    Upto500BuildingPlanModule,
    // SanctionBuildingPlanModule
  ]
})
export class CompletionCertificateModule { }
