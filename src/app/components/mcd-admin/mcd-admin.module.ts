
import { McdAdminRoutingModule } from './mcd-admin-routing.module';
import { McdAdminComponent } from './mcd-admin.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
//import { FormsModule } from '@angular/forms';
import { DashboardRoutingModule } from '../dashboard/dashboard-routing.module';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from "../../shared-modules/shared-modules.module";



@NgModule({
  declarations: [
    McdAdminComponent
  ],
  imports: [
    CommonModule,
    McdAdminRoutingModule,
  //   SharedModulesModule,
  //   DashboardRoutingModule,
  //   AngularMaterialModule,
  //   FormsModule,
  //   ReactiveFormsModule,
  ]
})
export class McdAdminModule { }

