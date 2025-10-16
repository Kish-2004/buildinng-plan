import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TemporaryDashboardComponent } from './temporary-dashboard/temporary-dashboard.component';

const routes: Routes = [
  //{ path: '', component: TemporaryDashboardComponent },
  { path: 'temporary-dashboard', component: TemporaryDashboardComponent },];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TemprorayDashboardRoutingModule { }
