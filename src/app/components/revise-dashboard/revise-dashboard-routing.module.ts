import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReviseDashboardComponent } from './revise-dashboard.component';
import { ReviseSanctionComponent } from './revise-sanction/revise-sanction.component';
import { ReviseDetailsIdComponent } from './revise-details-id/revise-details-id.component';
import { SanctionReleaseComponent } from '../dashboard/sanction-building-plan/sanction-release/sanction-release.component';
import { ReviseFullFormView } from './revise-full-form-view/revise-full-form-view.component';
import { ReviseReferBackComponent } from './revised-refer-back/revise-refer-back.component';
import { ReviseReferScdComponent } from './revise-refer-scd/revise-refer-scd.component';
import { ReviseReferBackSubmitComponent } from './revise-refer-back-submit/refer-back-submit.component';
import { FullFormViewComponent } from '../full-form-view/full-form-view.component';

const routes: Routes = [
  { path: '', component: ReviseDashboardComponent },
  { path: 'revise-Details/:status', component: ReviseSanctionComponent },
  { path: 'reviseApiLink/release', component: SanctionReleaseComponent },
  { path: 'formView', component: SanctionReleaseComponent },
  { path: 'revise/refer-back', component: ReviseReferBackComponent },
  { path: 'revise-error', component: ReviseFullFormView },
  { path: 'drawing-uploaded', component: SanctionReleaseComponent },
  { path: 'under-process', component: SanctionReleaseComponent },
  { path: 'pending-signature', component: SanctionReleaseComponent },
  { path: 'referSCD', component: ReviseReferScdComponent },
  { path: 'plan-paid', component: SanctionReleaseComponent },
  { path: 'permit-paid', component: SanctionReleaseComponent },
  { path: 'revised-Initiated', component: SanctionReleaseComponent },
  { path: 'referSubmit', component: ReviseReferBackSubmitComponent },
  { path: 'release', component: SanctionReleaseComponent },
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'NOC', loadChildren: () => import('../noc-forms/noc-forms.module').then(m => m.NocFormsModule) },
  
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReviseDashboardRoutingModule { }
