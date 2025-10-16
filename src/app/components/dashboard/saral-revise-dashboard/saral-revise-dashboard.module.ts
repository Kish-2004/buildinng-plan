import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SaralReviseDashboardRoutingModule } from './saral-revise-dashboard-routing.module';
import { SaralReviseDashboardComponent } from './saral-revise-dashboard.component';


import { AngularMaterialModule } from 'src/app/angular-material.module';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { QCommonModule } from '../../q-common/q-common.module';
import { SaralReviseReleaseComponent } from './saral-revise-release/saral-revise-release.component';
import { SaralBuildingPlanModule } from "../saral-building-plan/saral-building-plan.module";
import { SaralReviseReApplyComponent } from './saral-revise-re-apply/saral-revise-re-apply.component';
import { SaralReleaseComponent } from '../saral-building-plan/saral-release/saral-release.component';
import { SaralReviseSuccessComponent } from './saral-revise-success/saral-revise-success.component';
import { RevisedFormViewComponent } from './revised-form-view/revised-form-view.component';


@NgModule({
    declarations: [
        SaralReviseDashboardComponent,
        SaralReviseReleaseComponent,
        SaralReviseReApplyComponent,
        SaralReviseSuccessComponent,
        RevisedFormViewComponent
        // SaralReleaseComponent
    ],
    imports: [
        CommonModule,
        SaralReviseDashboardRoutingModule,
        AngularMaterialModule,
        QCommonModule,
        FormsModule,
        ReactiveFormsModule,
        SharedModulesModule,
        SaralBuildingPlanModule
    ]
})
export class SaralReviseDashboardModule { }
