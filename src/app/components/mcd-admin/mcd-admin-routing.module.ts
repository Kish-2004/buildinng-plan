import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import {McdAdminComponent} from '../mcd-admin/mcd-admin.component';
import { SearchByUserComponent } from '../searchByUser/searchByUser.component';
import { SaralReleaseComponent } from '../dashboard/saral-building-plan/saral-release/saral-release.component';
const routes: Routes = [
  { path: '', component:SearchByUserComponent},
  // { path: 'mcd-admin', component: McdAdminComponent },
  // { path: 'admin-search', component: SearchByUserComponent},
   { path: 'saralBuildingPlan', loadChildren: () => import('../searchByUser/saral-building-plan/saral-building-plan.module').then(m => m.SaralBuildingPlanModule) },
  { path: 'admin-search', loadChildren: () => import('../searchByUser/searchByUser.module').then(m=> m.SearchByUserModule)},
  { path: 'release', component: SaralReleaseComponent },
  { path: 'workflow-dashboard', loadChildren: () => import('../registration/workflow-dashboard/workflow-dashboard.module').then(m => m.WorkflowDashboardModule) },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class McdAdminRoutingModule { }
