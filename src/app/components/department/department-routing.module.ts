import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DepartmentDashboardComponent } from './department-dashboard/department-dashboard.component';
import { PageOneComponent } from './page-one/page-one.component';
import { SuccessComponent } from './success/success.component';
import { SelectViewDocumentComponent } from './select-view-document/select-view-document.component';
import { FeeUpdateComponent } from './fee-update/fee-update.component';
import { TownLawPlanComponent } from './town-law-plan/town-law-plan.component';
import { SearchDataByReqIDComponent } from '../common-components/searchDataByReqID/searchDataByReqID.component';
import { SearchComponent } from './search/search.component';
import { AdminSearchComponent } from './admin-search/admin-search.component';
import { SearchByUserComponent } from '../searchByUser/searchByUser.component';
import { CompletionAmountUpdateComponent } from './completionAmountUpdate/completionAmountUpdate.component';
// import {SearchByUserComponent} from '../common-components/search-by-user/search-by-user.component';
import { FormOneViewComponent } from '../searchByUser/sanction-building-plan/form-one-view/form-one-view.component';
import { UptoReleaseComponent } from '../dashboard/upto-500-building-plan/upto-release/upto-release.component';
import { FormOneSuccessComponent } from '../dashboard/upto-500-building-plan/form-one-success/form-one-success.component';
import { FullFormViewComponent } from '../full-form-view/full-form-view.component';
import { SaralReleaseComponent } from '../dashboard/saral-building-plan/saral-release/saral-release.component';
import { SelectConfirmDocumentComponent } from '../common-components/select-confirm-document/select-confirm-document.component';
import { SanctionReleaseComponent } from '../dashboard/sanction-building-plan/sanction-release/sanction-release.component';
import { DebarprofessionalComponent } from './debarprofessional/debarprofessional.component';
import { DebarProfessionalDashboardComponent } from './debarprofessional/debar-professional-dashboard/debar-professional-dashboard.component';
import { SearchByLoginComponent } from '../common-components/search-by-login/search-by-login.component';
const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard', component: DepartmentDashboardComponent
  },
  {
    path: 'pageOne', component: PageOneComponent
  },
  {
    path: 'success', component: SuccessComponent
  },
  {
    path: 'selectViewDocument', component: SelectViewDocumentComponent
  },
  {
    path: 'updateFee', component: FeeUpdateComponent
  },
  
{
    path: 'completion-updateFee', component: CompletionAmountUpdateComponent
  },
  {
  path: 'townAndLaw', component: TownLawPlanComponent
  },
{
  path: "search", component: SearchDataByReqIDComponent
},
{
  path: "searchById", component: SearchComponent
},
{ path: 'AES/SE/Search', component: SearchByLoginComponent},
{
  path: 'Dept-Search', component: SearchByUserComponent
},
// { 
//   path: 'MCD-Department-Search', component: SearchByUserComponent
// },
{
  path: "revenueSearch", component: AdminSearchComponent
},
{
  path:"debar-professional", component: DebarprofessionalComponent
},
{
  path:"debar-professional-ce", component: DebarProfessionalDashboardComponent
},
{
  path:"debar-professional/:userType?loginId=:loginId", component: DebarprofessionalComponent
},
{
  path: 'Dept-Search/saralBuildingPlan/FormOneview', component: FormOneViewComponent
},
{
  path: 'Dept-Search/saralBuildingPlan/error/:id', component: FormOneSuccessComponent
},
{
  path: 'Dept-Search/saralBuildingPlan/fullForm', component: FullFormViewComponent
},
{
  path: 'Dept-Search/saralBuildingPlan/release', component: SaralReleaseComponent
},
{
  path: 'Dept-Search/upto500BuildingPlan/release', component: UptoReleaseComponent,
  },
{
  path: 'Dept-Search/upto500BuildingPlan/FormOneview', component: FormOneViewComponent
},
{
  path: 'Dept-Search/upto500BuildingPlan/fullForm', component: FullFormViewComponent
},
{
  path: 'Dept-Search/upto500BuildingPlan/error/:id', component: FormOneSuccessComponent
},
{
  path: 'Dept-Search/viewConfirmDocument/:formType', component: SelectConfirmDocumentComponent
},
{
  path: 'Dept-Search/sanctionBuildingPlan/FormOneview', component: FormOneViewComponent
},
{
  path: 'Dept-Search/sanctionBuildingPlan/release', component: SanctionReleaseComponent
},
{ path:'fire-noc', loadChildren: () => import('../fire-noc/fire-noc.module').then(m=>m.FireNOCModule)},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DepartmentRoutingModule { }
