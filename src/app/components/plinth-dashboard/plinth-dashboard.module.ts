import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';



import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { DashboardModule } from '../dashboard/dashboard.module';
import { SanctionBuildingPlanModule } from '../dashboard/sanction-building-plan/sanction-building-plan.module';
import { Upto500BuildingPlanModule } from '../dashboard/upto-500-building-plan/upto-500-building-plan.module';
import { PlinthDashboardComponent } from './plinth-dashboard.component';
import { PlinthDashboardRoutingModule } from './plinth-dashboard-routing.module';
import { PlinthIntimationComponent } from './plinth-intimation/plinth-intimation.component';


@NgModule({
  declarations: [
    PlinthDashboardComponent,
    PlinthIntimationComponent,
  ],
  imports: [
    DashboardModule,
    SanctionBuildingPlanModule,
    Upto500BuildingPlanModule,
    CommonModule,
    PlinthDashboardRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    
  ],
  exports:[
    PlinthIntimationComponent,
  ]

})

export class PlinthDashboardModule { }
