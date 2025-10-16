import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoggedInComponent } from './logged-in/logged-in.component';
import { NotLoggedInComponent } from './not-logged-in/not-logged-in.component';
import { PaymentFormComponent } from './components/payment-form/payment-form.component';
import { ResponseComponent } from './components/response/response.component'
import { PaymemtSuccessComponent } from './components/paymemt-success/paymemt-success.component';
import { IsAuthenticatedGuard } from './guards/is-authenticated.guard';
import { RegistrationformComponent } from './components/login/registrationform/registrationform.component';
import { SERegistrationDashboardComponent } from './components/registration/se-registration-dashboard/se-registration-dashboard.component';
import { StatusComponent } from './components/registration/status/status.component';
import { ResponseRegistrationPaymentComponent } from './components/registration/response-registration-payment/response-registration-payment.component';
import { RenewalRegistrationComponent } from './components/registration/renewal-registration/renewal-registration.component';
import { OwnerViewComponent } from './components/property-owner/owner-view/owner-view.component';
import { OwnerDashboardComponent } from './components/property-owner/owner-dashboard/owner-dashboard.component';
import { CommonDashboardComponent } from './components/property-owner/common-dashboard/common-dashboard.component';
import { FireNocComponent } from './components/property-owner/fire-noc/fire-noc.component';
import { FireNocViewComponent } from './components/property-owner/fire-noc-view/fire-noc-view.component';
// import { StatusComponent } from './components/registration/status/status.component';
import { OwnerCommonComponent } from './components/property-owner/owner-common/owner-common.component';
import { OwnerTempViewComponent } from './components/property-owner/owner-temp-view/owner-temp-view.component';
import { RenewalRegistrationDashboardComponent } from './components/registration/renewal-registration-dashboard/renewal-registration-dashboard.component';
import { AdditionAlterationDashboardComponent } from './components/addition-alteration/addition-alteration-dashboard/addition-alteration-dashboard.component';
import { AdditionAlterationFormOneComponent } from './components/addition-alteration/addition-alteration-form-one/addition-alteration-form-one.component';
import { BuildingPlanComponent } from './components/building-plan/building-plan.component';

const routes: Routes = [
  // TEMPORARY ROUTE FOR TESTING YOUR PAGE.
  // This is outside the login area, so you can see it directly.
  { path: 'show-my-plan', component: BuildingPlanComponent },

  {
    path: '',
    component: NotLoggedInComponent,
    children: [{
      path: '',
      redirectTo: 'login',
      pathMatch: 'full'
    },
    {
      path: 'login',
      loadChildren: () => import('./components/login/login.module').then(m => m.LoginModule)
    },

    { path: 'registration', component: RegistrationformComponent },

    {
      path: 'response',
      component: ResponseComponent
    },
    { path: 'user-registration/AES/response', component: ResponseRegistrationPaymentComponent },
    { path: 'status', component: StatusComponent },
    ]
  },
  {
    path: 'main',
    component: LoggedInComponent,
    canActivate: [IsAuthenticatedGuard],

    children: [{
      path: '',
      redirectTo: 'dashboard',
      pathMatch: 'full'
    },
    
    {
      path: 'dashboard',
      // canActivate: [McdGuardGuard],
      loadChildren: () => import('./components/dashboard/dashboard.module').then(m => m.DashboardModule)
    },
    // <!-- Aman -- Start -->
    {
      path: 'addition-alteration',
      loadChildren: () => import('./components/addition-alteration/AdditionAlterationModule').then(m => m.AdditionAlterationModule)
    },
    // <!-- Aman -- End -->
    {
      path: 'noc-dashboard',
      loadChildren: () => import('./components/noc-dashboard/noc-dashboard.module').then(m => m.NocDashboardModule)
    },
    {
      path: 'mcd-admin',
      loadChildren: () => import('./components/mcd-admin/mcd-admin.module').then(m => m.McdAdminModule)
    },
    {
      // canActivate: [DasboardGuard],

      path: 'department',
      loadChildren: () => import('./components/department/department.module').then(m => m.DepartmentModule)
    },
    {
      path: 'payment',
      component: PaymentFormComponent
    },
    {
      path: "payment/success",
      component: PaymemtSuccessComponent
    },
    {
      path: "payment/response",
      loadChildren: () => import('./components/dashboard/dashboard.module').then(m => m.DashboardModule)
    },
    {
      path: 'se-registration-dashboard/:userType',
      component: SERegistrationDashboardComponent
    },
    {
      path: 'renewal-registration-dashboard/:userType',
      component: RenewalRegistrationDashboardComponent
    },

    {
      path: 'supervisior-registration-dashboard/:userType',
      component: SERegistrationDashboardComponent
    },

    {
      path: 'engineer-registration-dashboard/:userType',
      component: SERegistrationDashboardComponent
    },
    {
      path: 'owner-registration/view', component: OwnerViewComponent
    },
    {
      path: 'owner-registration/dashboard', component: OwnerDashboardComponent
    },
    {
      path: 'owner-registration/dashboard/common-dashboard', component: CommonDashboardComponent
    },
    {
      path: 'owner-registration/dashboard/temp-view/:id', component: OwnerTempViewComponent
    },
    { path: 'owner-registration/dashboard/fire-noc', component: FireNocComponent },
    { path: 'owner-registration/dashboard/:formType', component: OwnerCommonComponent },
    { path: 'owner-registration/dashboard/fire-noc/view/:id', component: FireNocViewComponent },
    {
      path: 'architect-registration-dashboard/:userType',
      component: SERegistrationDashboardComponent
    },

    { path: ':userType/dashboard', loadChildren: () => import('../app/components/registration/workflow-dashboard/workflow-dashboard.module').then(m => m.WorkflowDashboardModule) },

    {
      path: 'user-renewal/:userType',
      component: RenewalRegistrationComponent
    },
    { path: 'building-plan', component: BuildingPlanComponent },

      // {
      // 	path: "updateFeeDetails",
      // 	component: FeeUpdateComponent
      // },
    ]
  },
  { path: 'plinth-intimation', loadChildren: () => import('./components/plinth-dashboard/plinth-dashboard.module').then(m => m.PlinthDashboardModule) },
  { path: 'revise-sanction', loadChildren: () => import('./components/revise-dashboard/revise-dashboard.module').then(m => m.ReviseDashboardModule) },
  { path: 'completion-certificates', loadChildren: () => import('./components/completion-certificate/completion-certificate.module').then(m => m.CompletionCertificateModule) },
  { path: 'planReleaseList', loadChildren: () => import('./components/plan-release-list/plan-release-list.module').then(m => m.PlanReleaseListModule) },
  { path: 'user-registration/:userType', loadChildren: () => import('./components/registration/registration.module').then(m => m.RegistrationModule) },
  // { path: 'status/:statusType', loadChildren: () => import('./components/registration/registration.module').then(m => m.RegistrationModule) },
  { path: 'fee-calculator', loadChildren: () => import('./components/common-components/fee-calculator/fee-calculator.module').then(m => m.FeeCalculatorModule) },
  { path: 'fire-noc', loadChildren: () => import('./components/fire-noc/fire-noc.module').then(m => m.FireNOCModule) },
  { path: 'temp-dashboard', loadChildren: () => import('./components/temproray-dashboard/temproray-dashboard.module').then(m => m.TemprorayDashboardModule) },
  { path: 'owner-registration', loadChildren: () => import('./components/property-owner/property-owner.module').then(m => m.PropertyOwnerModule) },
  // { path: 'dynamic-dashboard', loadChildren: () => import('./components/dynamic-dashboard/dynamic-dashboard.module').then(m => m.DynamicDashboardModule) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

