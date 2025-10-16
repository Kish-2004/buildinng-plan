import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PlanReleaseListRoutingModule } from './plan-release-list-routing.module';
import { SearchFormReleaseListComponent } from './searchFormReleaseList/searchFormReleaseList.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { QCommonModule } from '../q-common/q-common.module';
import { SharedModule } from 'primeng/api';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { PlanReleasePopupComponent } from './plan-release-popup/plan-release-popup.component';


@NgModule({
  declarations: [
    SearchFormReleaseListComponent,
     PlanReleasePopupComponent
  ],
  imports: [
    CommonModule,
    // LoginRoutingModule,
    ReactiveFormsModule,
    AngularMaterialModule,
    PlanReleaseListRoutingModule,
    SharedModulesModule,
    //QCommonModule,    
    
  ]
})
export class PlanReleaseListModule { }
