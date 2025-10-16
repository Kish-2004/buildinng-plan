import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TemprorayDashboardRoutingModule } from './temproray-dashboard-routing.module';
import { TemporaryDashboardComponent } from './temporary-dashboard/temporary-dashboard.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { LoginModule } from '../login/login.module';
import { MatSelectFilterModule } from 'mat-select-filter';
import { TempDashboardPopupComponent } from './temp-dashboard-popup/temp-dashboard-popup.component';


@NgModule({
  declarations: [
    TemporaryDashboardComponent,
    TempDashboardPopupComponent
  ],
  imports: [
    CommonModule,
    TemprorayDashboardRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    LoginModule,
    MatSelectFilterModule
  ]
})
export class TemprorayDashboardModule { }
