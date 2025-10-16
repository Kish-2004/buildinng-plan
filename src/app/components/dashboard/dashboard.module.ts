import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';

import { NotifyRoadModalPopupComponent } from './notify-road-modal-popup/notify-road-modal-popup.component';

import { ReactiveFormsModule } from '@angular/forms';
import { UppercaseInputDirective } from 'src/app/derective/uppercase-input.directive';

import { SearchDataByReqIDComponent } from '../common-components/searchDataByReqID/searchDataByReqID.component';
import { SearchComponent } from './search/search.component';
import { SharedModulesModule } from "../../shared-modules/shared-modules.module";
import { SanctionBuildingPlanModule } from './sanction-building-plan/sanction-building-plan.module';
import { SaralReviseDashboardModule } from './saral-revise-dashboard/saral-revise-dashboard.module';
import { SaralFormSuccessComponent } from './saral-form-success/saral-form-success.component';
import { RejectionReapplyDashboardModule } from './rejection-reapply-dashboard/rejection-reapply-dashboard.module';
import { CompletionCertificateModule } from '../completion-certificate/completion-certificate.module';
import { RenewalPopupComponent } from './renewal-popup/renewal-popup.component';

@NgModule({
    declarations: [
        DashboardComponent,
        NotifyRoadModalPopupComponent,
        SearchComponent,
        SaralFormSuccessComponent,
        RenewalPopupComponent
    ],
    imports: [
        CommonModule,
        DashboardRoutingModule,
        AngularMaterialModule,
        FormsModule,
        ReactiveFormsModule,
        SharedModulesModule,
        SaralReviseDashboardModule,
        RejectionReapplyDashboardModule,
        // CompletionCertificateModule
    ],
    exports:[
        SanctionBuildingPlanModule
    ]
})
export class DashboardModule { }
