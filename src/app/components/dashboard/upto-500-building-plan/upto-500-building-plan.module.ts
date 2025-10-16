import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'

import { Upto500BuildingPlanRoutingModule } from './upto-500-building-plan-routing.module';
import { FormOneComponent } from './form-one/form-one.component';


import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../../q-common/q-common.module';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormTwoComponent } from './form-two/form-two.component';
import { UptoSanctionComponent } from './upto-sanction/upto-sanction.component';
import { FormOneSuccessComponent } from './form-one-success/form-one-success.component';
import { SharedModulesModule } from '../../../shared-modules/shared-modules.module';
import { UptoReleaseComponent } from './upto-release/upto-release.component';
import { ShowReferbackComponent } from './showReferback/showReferback.component';
@NgModule({
  declarations: [
    FormOneComponent,
    FormTwoComponent,
    UptoSanctionComponent,
    FormOneSuccessComponent,
    UptoReleaseComponent,
    FormOneSuccessComponent,
    ShowReferbackComponent,
  ],
  imports: [
    CommonModule,
    Upto500BuildingPlanRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    MatProgressSpinnerModule,
    SharedModulesModule,
    
  ],
  exports:[
    FormOneComponent,
    FormTwoComponent,
    UptoSanctionComponent,
    FormOneSuccessComponent,
    UptoReleaseComponent,
    FormOneSuccessComponent,
    ShowReferbackComponent,
    // PlinthObservationComponent,
    // PlinthObservationViewComponent,
    // PlinthAppliedViewComponent
  ]
})
export class Upto500BuildingPlanModule { }
