import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RejectionReapplyDashboardComponent } from './rejection-reapply-dashboard.component';
import { RejectionReapplySanctionComponent } from './rejection-reapply-sanction/rejection-reapply-sanction.component';
import { ViewFormComponent } from './view-form/view-form.component';
import { SaralSanctionComponent } from '../../common-components/saral-sanction/saral-sanction.component';
import { FullFormViewComponent } from '../../full-form-view/full-form-view.component';
import { SanctionReleaseComponent } from '../sanction-building-plan/sanction-release/sanction-release.component';
import { DepartmentSanctionComponent } from '../sanction-building-plan/department-sanction/department-sanction.component';
// import { ShowReferBackComponent } from '../sanction-building-plan/showReferBack/showReferBack.component';
import { ReferSCDComponent } from '../sanction-building-plan/refer-scd/refer-scd.component';
import { ReferBackSubmitComponent } from '../sanction-building-plan/refer-back-submit/refer-back-submit.component';
import { ReferBackComponent } from '../sanction-building-plan/refer-back/refer-back.component';
// import { ReferSCDComponent } from './refer-scd/refer-scd.component';
// import { ReferBackSubmitComponent } from './refer-back-submit/refer-back-submit.component';

const routes: Routes = [
  { path: '', component: RejectionReapplyDashboardComponent },
  { path: 'rejection-reapply/:status', component: RejectionReapplySanctionComponent },
  { path: 'rejection-reapply-viewForm', component: ViewFormComponent},
  {path: 'formTwo', component: SaralSanctionComponent},
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'permit-paid', component: SanctionReleaseComponent },
  { path: 'saralSanction', component: DepartmentSanctionComponent },
  { path: 'drawing-uploaded', component: ViewFormComponent },
  { path: 'formSubmitView', component: ViewFormComponent },
  // { path: 'showReferback/:id', component: ShowReferBackComponent },
  { path: 'referBack', component: ReferBackComponent },
  { path: 'referSCD', component: ReferSCDComponent },
  { path: 'referSubmit', component: ReferBackSubmitComponent },
  { path: 'release', component: SanctionReleaseComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RejectionReapplyDashboardRoutingModule { }
