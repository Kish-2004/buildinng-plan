import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { SharedModulesModule } from '../../../shared-modules/shared-modules.module';
import { FormOneViewComponent } from './form-one-view/form-one-view.component';
import { Upto500BuildingPlanRoutingModule } from './upto-500-building-plan-routing.module';

//import { Upto500BuildingPlanRoutingModule } from '../../dashboard/upto-500-building-plan/upto-500-building-plan-routing.module';





@NgModule({
  declarations: [
    FormOneViewComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    Upto500BuildingPlanRoutingModule,
    SharedModulesModule 
  ]
})
export class Upto500BuildingPlanModule { }
