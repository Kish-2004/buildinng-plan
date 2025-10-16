import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchByUserComponent } from './searchByUser.component';
import { SearchByUserRoutingModule } from './searchByUser-routing.module';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';



@NgModule({
  imports: [
    CommonModule,
    SearchByUserRoutingModule,
    AngularMaterialModule,
    SharedModulesModule,
    QCommonModule,
   // FormsModule,
   
    // Upto500BuildingPlanModule,
    // SaralBuildingPlanModule
  ],
  declarations: [
    SearchByUserComponent,

  ]
})
export class SearchByUserModule { }
