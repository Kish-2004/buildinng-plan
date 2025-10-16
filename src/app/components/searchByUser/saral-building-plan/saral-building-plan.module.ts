import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { SaralBuildingPlanRoutingModule } from './saral-building-plan-routing.module';
import { SharedModulesModule } from '../../../shared-modules/shared-modules.module';
import { FormOneViewComponent } from './form-one-view/form-one-view.component';
@NgModule({
  declarations: [
    FormOneViewComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SaralBuildingPlanRoutingModule,
    SharedModulesModule

  ]
})
export class SaralBuildingPlanModule { }
