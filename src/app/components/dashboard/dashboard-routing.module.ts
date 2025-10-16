import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { SelectConfirmDocumentComponent } from '../common-components/select-confirm-document/select-confirm-document.component';
import { ChangePasswordComponent } from '../common-components/chnagePassword/chnagePassword.component';
import { SearchDataByReqIDComponent } from '../common-components/searchDataByReqID/searchDataByReqID.component';
import { SearchComponent } from './search/search.component';
import { PaymentReciptDownloadComponent } from '../common-components/paymentReciptDownload/paymentReciptDownload.component';
import {SearchByUserComponent} from '../common-components/search-by-user/search-by-user.component';
import { SelectViewDocumentComponent } from '../department/select-view-document/select-view-document.component';
import { PaymentComponent } from '../registration/payment/payment.component';
import { RenewalRegistrationComponent } from '../registration/renewal-registration/renewal-registration.component';
import { SERegistrationDashboardComponent } from '../registration/se-registration-dashboard/se-registration-dashboard.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'viewConfirmDocument/:formType', component: SelectConfirmDocumentComponent },
  { path: 'saralBuildingPlan', loadChildren: () => import('./saral-building-plan/saral-building-plan.module').then(m => m.SaralBuildingPlanModule) },
  { path: 'upto500BuildingPlan', loadChildren: () => import('./upto-500-building-plan/upto-500-building-plan.module').then(m => m.Upto500BuildingPlanModule) },
  { path: 'sanctionBuildingPlan', loadChildren: () => import('./sanction-building-plan/sanction-building-plan.module').then(m => m.SanctionBuildingPlanModule) },
  { path: 'Plinth-Dashboard', loadChildren: () => import('../plinth-dashboard/plinth-dashboard-routing.module').then(m => m.PlinthDashboardRoutingModule) },
  { path: 'revise-dashboard', loadChildren: () => import('../revise-dashboard/revise-dashboard-routing.module').then(m => m.ReviseDashboardRoutingModule) },  
  { path: 'completion-certificates', loadChildren: () => import('../completion-certificate/completion-certificate.module').then(m=>m.CompletionCertificateModule) },
  { path: 'Saral-Revise', loadChildren: () => import('../dashboard/saral-revise-dashboard/saral-revise-dashboard.module').then(m => m.SaralReviseDashboardModule) },
  { path: 'fire-noc', loadChildren: () => import('../fire-noc/fire-noc-routing.module').then(m => m.FireNOCRoutingModule) },
  { path: 'changePassword', component: ChangePasswordComponent },
  { path: 'search', component: SearchDataByReqIDComponent},
  { path: 'CA/E/S-Search', component: SearchByUserComponent},
  { path: 'dashboard-search', loadChildren: () => import('../searchByUser/searchByUser.module').then(m => m.SearchByUserModule)},
  { path: 'temp-dashboard', loadChildren: () => import('../temproray-dashboard/temproray-dashboard-routing.module').then(m => m.TemprorayDashboardRoutingModule) },
  {
    path:"searchById", component:SearchComponent
  },
  {
    path:"selectViewDocument", component:SelectViewDocumentComponent
  },
  {
    path:"paymentRecipt", component:PaymentReciptDownloadComponent
  },
  {path:"rejection-reapply", loadChildren: () => import('../dashboard/rejection-reapply-dashboard/rejection-reapply-dashboard.module').then(m => m.RejectionReapplyDashboardModule)},
  {
    path: 'se-registration-dashboard/:userType', component: SERegistrationDashboardComponent
  },
  {
    path: 'engineer-registration-dashboard/:userType/renewal', component: RenewalRegistrationComponent
  },
  {
    path: 'supervisor-registration-dashboard/:userType/renewal', component: RenewalRegistrationComponent
  },
  {
    path: 'architecture-registration-dashboard/:userType/renewal', component: RenewalRegistrationComponent
  },
  {
    path: 'se-registration-dashboard/:userType/renewal', component: RenewalRegistrationComponent
  },
  {
    path: 'se-registration-dashboard/:userType/renewal/payment', component: PaymentComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
