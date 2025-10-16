import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'

import { SaralBuildingPlanRoutingModule } from './saral-building-plan-routing.module';
import { SaralBuildingPlanComponent } from './saral-building-plan.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../../q-common/q-common.module';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SaralBuildingPlan2Component } from './saral-building-plan2/saral-building-plan2.component';
import { SaralFormSuccessComponent } from './saral-form-success/saral-form-success.component';
import { SaralSanctionComponent } from './saral-sanction/saral-sanction.component';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { SaralReleaseComponent } from './saral-release/saral-release.component';
import { ShowReferbackComponent } from './showReferback/showReferback.component';


@NgModule({
  declarations: [
    SaralBuildingPlanComponent,
    SaralBuildingPlan2Component,
    SaralFormSuccessComponent,
    SaralSanctionComponent,
    SaralReleaseComponent,
    ShowReferbackComponent
  ],
  imports: [
    CommonModule,
    SaralBuildingPlanRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    MatProgressSpinnerModule,
    SharedModulesModule
  ],
  exports:[
    SaralReleaseComponent
  ]
})
export class SaralBuildingPlanModule { }
