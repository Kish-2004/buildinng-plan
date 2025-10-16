import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { FormOneComponent } from './form-one/form-one.component';
// import { FormTwoComponent } from './form-two/form-two.component';
import { FormOneSuccessComponent } from './form-one-success/form-one-success.component';
import { DepartmentSanctionComponent } from './department-sanction/department-sanction.component';
import { SanctionReleaseComponent } from './sanction-release/sanction-release.component';
import { ReferBackComponent } from './refer-back/refer-back.component';
import { ReferSCDComponent } from './refer-scd/refer-scd.component';
import { ReferBackSubmitComponent } from './refer-back-submit/refer-back-submit.component';
import { CafOneSubmitComponent } from '../../common-components/caf-one-submit/caf-one-submit.component';
import { CafTwoSubmitComponent } from '../../common-components/caf-two-submit/caf-two-submit.component';
import { FullFormViewComponent } from '../../full-form-view/full-form-view.component';
import { ShowReferBackComponent } from './showReferBack/showReferBack.component';
import { FormOneViewComponent } from '../../searchByUser/sanction-building-plan/form-one-view/form-one-view.component';
import { SaralSanctionComponent } from '../saral-building-plan/saral-sanction/saral-sanction.component';
import { CompletionReferBackComponent } from '../../completion-certificate/completion-refer-back/completion-refer-back.component';

const routes: Routes = [
  // { path: 'saralSanction', component: SaralSanctionComponent },
  { path: 'formOne', component: CafOneSubmitComponent },
  { path: 'FormOneview', component: FormOneViewComponent },
  { path: 'formTwo', component: CafTwoSubmitComponent },
  { path: 'success/:id', component: FormOneSuccessComponent },
  { path: 'saralSanction', component: DepartmentSanctionComponent },
  { path: 'viewFormOne/:id', component: FormOneSuccessComponent },
  { path: 'showReferback/:id', component: ShowReferBackComponent },
  { path: 'release', component: SanctionReleaseComponent },
  { path: 'referBack', component: ReferBackComponent },
  { path: 'completionReferback', component: CompletionReferBackComponent },
  { path: 'referSCD', component: ReferSCDComponent },
  { path: 'referSubmit', component: ReferBackSubmitComponent },
  { path: 'NOC', loadChildren: () => import('../../noc-forms/noc-forms.module').then(m => m.NocFormsModule) },
  { path: 'error/:id', component: FormOneSuccessComponent },
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'revised', component: DepartmentSanctionComponent},
  { path: 'completion', component: DepartmentSanctionComponent},
  // { path: 'revised-Initiated', component: FullFormViewComponent},
  // { path: 'revise-dashboard', loadChildren: () => import('../../revise-dashboard/revise-dashboard-routing.module').then(m => m.ReviseDashboardRoutingModule) },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SanctionBuildingPlanRoutingModule { }
