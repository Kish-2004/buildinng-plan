import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SanctionReleaseComponent } from '../dashboard/sanction-building-plan/sanction-release/sanction-release.component';
import { FullFormViewComponent } from '../full-form-view/full-form-view.component';
import { CompletionCertificateComponent } from './completion-certificate.component';
import { CompletionFullFormViewComponent } from './completion-full-form-view/completion-full-form-view.component';
import { CompletionReferBackSubmitComponent } from './completion-refer-back-submit/completion-refer-back-submit.component';
import { CompletionReferBackComponent } from './completion-refer-back/completion-refer-back.component';
import { CompletionReferScdComponent } from './completion-refer-scd/completion-refer-scd.component';
import { CompletionSanctionComponent } from './completion-sanction/completion-sanction.component';
import { CompletionPermitFeeComponent } from './completionPermitFee/completionPermitFee.component';
import { CompletionDocumnetReferbackComponent } from './completion-documnet-referback/completion-documnet-referback.component';

const routes: Routes = [
  { path: '', component: CompletionCertificateComponent },
  { path: 'completion-Details/:status', component: CompletionSanctionComponent },
  { path: 'completionApiLink/release', component: SanctionReleaseComponent },
  { path: 'formView', component: SanctionReleaseComponent },
  { path: 'completion/refer-back', component: CompletionReferBackComponent },
  { path: 'completion-error', component: CompletionFullFormViewComponent },
  { path: 'drawing-uploaded', component: CompletionFullFormViewComponent },
  { path: 'under-process', component: SanctionReleaseComponent },
  { path: 'referbackSCD', component: CompletionDocumnetReferbackComponent },
  { path: 'pending-signature', component: CompletionPermitFeeComponent },
  { path: 'referSCD', component: CompletionReferScdComponent },
  { path: 'plan-paid', component: CompletionPermitFeeComponent },
  { path: 'permit-paid', component: CompletionPermitFeeComponent },
  { path: 'certificate-issued', component: CompletionPermitFeeComponent },
  { path: 'completion-Initiated', component: SanctionReleaseComponent },
  { path: 'referSubmit', component: CompletionReferBackSubmitComponent },
  { path: 'release', component: SanctionReleaseComponent },
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'NOC', loadChildren: () => import('../noc-forms/noc-forms.module').then(m => m.NocFormsModule) },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CompletionCertificateRoutingModule { }
