import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NocDashboardComponent } from './noc-dashboard.component';
import { MainDashboardComponent } from './main-dashboard/main-dashboard.component';
import {NocApprovedComponent} from '../noc-dashboard/noc-approved/noc-approved.component';
import { NocRejectedComponent } from './noc-rejected/noc-rejected.component';
import { SearchByUserComponent } from '../searchByUser/searchByUser.component';
import { SelectConfirmDocumentComponent } from '../common-components/select-confirm-document/select-confirm-document.component';
import { PageOneComponent } from '../department/page-one/page-one.component';
import { SuccessComponent } from '../department/success/success.component';
// import {SearchByUserComponent} from '../common-components/search-by-user/search-by-user.component';
const routes: Routes = [
  { path: '', component: NocDashboardComponent },
  { path: 'noc-dashboard', component: NocDashboardComponent },
  { path: 'main-noc-dashboard/:status', component: MainDashboardComponent },
  { path: 'main-noc-dashboard/:status/Approved', component: NocApprovedComponent },
  { path: 'main-noc-dashboard/:status/rejected', component: NocRejectedComponent },
  // { path: 'NOC-Search', component: SearchByUserComponent  },
  { path: 'NOC-Search', component: SearchByUserComponent},
  { path: 'NOC-Search/main-noc-dashboard/:status', component: MainDashboardComponent },
  { path: 'NOC-Search/main-noc-dashboard/:status/Approved', component: NocApprovedComponent },
  { path: 'NOC-Search/sanctionBuildingPlan', loadChildren: () => import('../dashboard/sanction-building-plan/sanction-building-plan.module').then(m => m.SanctionBuildingPlanModule) },
  { path: 'NOC-Search/viewConfirmDocument/:formType', component: SelectConfirmDocumentComponent },
  { path: 'NOC-Search/upto500BuildingPlan', loadChildren: () => import('../dashboard/upto-500-building-plan/upto-500-building-plan.module').then(m => m.Upto500BuildingPlanModule) },
  { path: 'NOC-Search/pageOne', component: PageOneComponent},
  {path: 'NOC-Search/success', component: SuccessComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NocDashboardRoutingModule { }
