import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReviseDashboardRoutingModule } from './revise-dashboard-routing.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { ReviseDashboardComponent } from './revise-dashboard.component';
import { DashboardModule } from '../dashboard/dashboard.module';
import { ReviseSanctionComponent } from './revise-sanction/revise-sanction.component';
import { SanctionBuildingPlanModule } from '../dashboard/sanction-building-plan/sanction-building-plan.module';
import { Upto500BuildingPlanModule } from '../dashboard/upto-500-building-plan/upto-500-building-plan.module';
import { ReviseDetailsIdComponent } from './revise-details-id/revise-details-id.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { ReviseFullFormView } from './revise-full-form-view/revise-full-form-view.component';
import { ReviseReferBackComponent } from './revised-refer-back/revise-refer-back.component';
import { ReviseReferScdComponent } from './revise-refer-scd/revise-refer-scd.component';
import { ReviseReferBackSubmitComponent } from './revise-refer-back-submit/refer-back-submit.component';


@NgModule({
  declarations: [
    ReviseDashboardComponent,
    ReviseSanctionComponent,
    ReviseDetailsIdComponent,
    ReviseFullFormView,
    ReviseReferBackComponent,
    ReviseReferScdComponent,
    ReviseReferBackSubmitComponent
  ],
  imports: [
    CommonModule,
    ReviseDashboardRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    DashboardModule,
    SanctionBuildingPlanModule,
    Upto500BuildingPlanModule,
  ]
})
export class ReviseDashboardModule { }
