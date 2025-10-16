import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SelectConfirmDocumentComponent } from '../common-components/select-confirm-document/select-confirm-document.component';
import { SearchByUserComponent } from './searchByUser.component';
import { CafOneViewComponent } from '../common-components/caf-one-view/caf-one-view.component';
import { PageOneComponent } from '../department/page-one/page-one.component';


const routes: Routes = [
  {path:'', component:SearchByUserComponent},
  { path: 'viewConfirmDocument/:formType', component: SelectConfirmDocumentComponent },
  { path: 'upto500BuildingPlan', loadChildren: () => import('./upto-500-building-plan/upto-500-building-plan.module').then(m => m.Upto500BuildingPlanModule) },
  { path: 'sanctionBuildingPlan', loadChildren: () => import('./sanction-building-plan/sanction-building-plan.module').then(m => m.SanctionBuildingPlanModule) },
  { path: 'saralBuildingPlan', loadChildren: () => import('./saral-building-plan/saral-building-plan.module').then(m => m.SaralBuildingPlanModule) },
  {path: 'pageOne', component: PageOneComponent},
  {path: 'selectViewDocument', component: SelectConfirmDocumentComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class SearchByUserRoutingModule { }
