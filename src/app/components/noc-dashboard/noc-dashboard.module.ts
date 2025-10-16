import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NocDashboardRoutingModule } from './noc-dashboard-routing.module';
import { NocDashboardComponent } from './noc-dashboard.component';
import { MainDashboardComponent } from './main-dashboard/main-dashboard.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { NocFormsModule } from '../noc-forms/noc-forms.module';
import { NocApprovedComponent } from './noc-approved/noc-approved.component';
import { NocRejectedComponent } from './noc-rejected/noc-rejected.component';
@NgModule({
  declarations: [
    NocDashboardComponent,
    MainDashboardComponent,
    NocApprovedComponent,
    NocRejectedComponent
  ],
  imports: [
    CommonModule,
    NocDashboardRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    NocFormsModule
  ]
})
export class NocDashboardModule { }
