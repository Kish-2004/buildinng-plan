import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'


import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../../q-common/q-common.module';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SanctionBuildingPlanRoutingModule } from './sanction-building-plan-routing.module';
import { FormOneComponent } from './form-one/form-one.component';
import { FormTwoComponent } from './form-two/form-two.component';
import { FormOneSuccessComponent } from './form-one-success/form-one-success.component';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { DepartmentSanctionComponent } from './department-sanction/department-sanction.component';
import { SanctionReleaseComponent } from './sanction-release/sanction-release.component';
import { ReferBackComponent } from './refer-back/refer-back.component';
import { ReferSCDComponent } from './refer-scd/refer-scd.component';
import { ReferBackSubmitComponent } from './refer-back-submit/refer-back-submit.component';
import { NocFormsModule } from '../../noc-forms/noc-forms.module';
import { ShowReferBackComponent } from './showReferBack/showReferBack.component';
import { Upto500BuildingPlanModule } from '../upto-500-building-plan/upto-500-building-plan.module';
@NgModule({
  declarations: [
    FormOneComponent,
    FormTwoComponent,
    FormOneSuccessComponent,
    DepartmentSanctionComponent,
    SanctionReleaseComponent,
    ReferBackComponent,
    ReferSCDComponent,
    ReferBackSubmitComponent,
    ShowReferBackComponent,
  ],
  imports: [
    CommonModule,
    SanctionBuildingPlanRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    MatProgressSpinnerModule,
    SharedModulesModule,
    NocFormsModule,
    Upto500BuildingPlanModule
    
  ],
  exports:[
    FormOneComponent,
    FormTwoComponent,
    FormOneSuccessComponent,
    DepartmentSanctionComponent,
    SanctionReleaseComponent,
    ReferBackComponent,
    ReferSCDComponent,
    ReferBackSubmitComponent,
    ShowReferBackComponent,
  ]
})
export class SanctionBuildingPlanModule { }