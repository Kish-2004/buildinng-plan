import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FeeCalculatorComponent } from './fee-calculator/fee-calculator.component';


const routes: Routes = [
  { path: '', component: FeeCalculatorComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeeCalculatorRoutingModule { }
