import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeeCalculatorComponent } from './fee-calculator/fee-calculator.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectFilterModule } from 'mat-select-filter';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { LoginModule } from '../../login/login.module';
import { QCommonModule } from '../../q-common/q-common.module';
import { FeeCalculatorRoutingModule } from './fee-calculator-routing.module';



@NgModule({
  declarations: [
    FeeCalculatorComponent
  ],
  imports: [
    CommonModule,
    FeeCalculatorRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    LoginModule,
    MatSelectFilterModule
  ]
})
export class FeeCalculatorModule { }
