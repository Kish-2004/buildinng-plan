import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WorkflowDashboardRoutingModule } from './workflow-dashboard-routing.module';
import { WorkflowDashboardComponent } from './workflow-dashboard.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { SharedModule } from 'primeng/api';
import { RegistrationRoutingModule } from '../registration-routing.module';
import { QCommonModule } from '../../q-common/q-common.module';
import { FormsModule } from '@angular/forms';
import { AssistantArchitectDashboardComponent } from './assistant-architect-dashboard/assistant-architect-dashboard.component';
import { SuccessComponent } from './success/success.component';


@NgModule({
  declarations: [
    WorkflowDashboardComponent,
    AssistantArchitectDashboardComponent,
    SuccessComponent
  ],
  imports: [
    CommonModule,
    WorkflowDashboardRoutingModule,
    AngularMaterialModule,
    SharedModule,
    RegistrationRoutingModule,
    QCommonModule,
    FormsModule
  ]
})
export class WorkflowDashboardModule { }
