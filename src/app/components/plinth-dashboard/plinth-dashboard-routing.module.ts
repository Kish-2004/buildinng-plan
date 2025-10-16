import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlinthDashboardComponent } from './plinth-dashboard.component';
import { PlinthIntimationComponent } from './plinth-intimation/plinth-intimation.component';

const routes: Routes = [
  { path: '', component: PlinthDashboardComponent },
  { path: 'Plinth-Details/:status', component: PlinthIntimationComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlinthDashboardRoutingModule { }
