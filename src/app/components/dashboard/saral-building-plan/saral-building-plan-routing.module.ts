import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// import { SaralBuildingPlanComponent } from './saral-building-plan.component';
// import { SaralBuildingPlan2Component } from './saral-building-plan2/saral-building-plan2.component';
import { SaralFormSuccessComponent } from './saral-form-success/saral-form-success.component';
import { SaralSanctionComponent } from '../../common-components/saral-sanction/saral-sanction.component';
import { SaralReleaseComponent } from './saral-release/saral-release.component';
import { CafOneSubmitComponent } from '../../common-components/caf-one-submit/caf-one-submit.component';
import { CafTwoSubmitComponent } from '../../common-components/caf-two-submit/caf-two-submit.component';
import { FullFormViewComponent } from '../../full-form-view/full-form-view.component';
import { ShowReferbackComponent } from './showReferback/showReferback.component';

const routes: Routes = [
  { path: '', component: CafOneSubmitComponent },
  { path: 'formOne', component: CafOneSubmitComponent },
  { path: 'formTwo', component: CafTwoSubmitComponent },
  { path: 'success/:id', component: SaralFormSuccessComponent },
  { path: 'saralSanction', component: SaralSanctionComponent },
  { path: 'release', component: SaralReleaseComponent },
  { path: 'viewFormOne/:id', component: SaralFormSuccessComponent },
  { path: 'error/:id', component: SaralFormSuccessComponent },
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'showReferback/:id', component: ShowReferbackComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaralBuildingPlanRoutingModule { }
