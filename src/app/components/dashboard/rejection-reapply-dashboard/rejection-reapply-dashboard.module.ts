import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RejectionReapplyDashboardRoutingModule } from './rejection-reapply-dashboard-routing.module';
import { RejectionReapplyDashboardComponent } from './rejection-reapply-dashboard.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { RejectionReapplySanctionComponent } from './rejection-reapply-sanction/rejection-reapply-sanction.component';
import { SanctionBuildingPlanModule } from '../sanction-building-plan/sanction-building-plan.module';
import { QCommonModule } from '../../q-common/q-common.module';
import { ViewFormComponent } from './view-form/view-form.component';
import { RejectionReapplyDrawingUplodedComponent } from './rejection-reapply-drawing-uploded/rejection-reapply-drawing-uploded.component';



@NgModule({
  declarations: [
    RejectionReapplyDashboardComponent,
    RejectionReapplySanctionComponent,
    ViewFormComponent,
    RejectionReapplyDrawingUplodedComponent
  ],
  imports: [
    CommonModule,
    RejectionReapplyDashboardRoutingModule,
    AngularMaterialModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    SanctionBuildingPlanModule,
    QCommonModule,
   

  ]
})
export class RejectionReapplyDashboardModule { }
