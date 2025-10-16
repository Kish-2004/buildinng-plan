import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { SanctionBuildingPlanRoutingModule } from './sanction-building-plan-routing.module';
import { SharedModulesModule } from '../../../shared-modules/shared-modules.module';
import { FormOneViewComponent } from './form-one-view/form-one-view.component';
@NgModule({
  declarations: [
    FormOneViewComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SanctionBuildingPlanRoutingModule,
    SharedModulesModule

  ]
})
export class SanctionBuildingPlanModule { }


