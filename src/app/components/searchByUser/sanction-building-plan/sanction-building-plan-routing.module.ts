import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormOneViewComponent } from './form-one-view/form-one-view.component';
import { SanctionReleaseComponent } from '../../dashboard/sanction-building-plan/sanction-release/sanction-release.component';
import { FullFormViewComponent } from '../../full-form-view/full-form-view.component';
import { ShowReferbackComponent } from '../../dashboard/saral-building-plan/showReferback/showReferback.component';
import { ReferBackComponent } from '../../dashboard/sanction-building-plan/refer-back/refer-back.component';
import { CafTwoSubmitComponent } from '../../common-components/caf-two-submit/caf-two-submit.component';
import { CafOneViewComponent } from '../../common-components/caf-one-view/caf-one-view.component';
import { SaralSanctionComponent } from '../../common-components/saral-sanction/saral-sanction.component';

const routes: Routes = [
  { path: 'FormOneview', component: FormOneViewComponent },
  { path: 'release', component: SanctionReleaseComponent },
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'showReferback/:id', component: ShowReferbackComponent },
  { path: 'referBack', component: ReferBackComponent },
  { path: 'formTwo', component: CafTwoSubmitComponent},
  // { path: 'error', component: CafOneViewComponent},
  { path: 'error/:id', component: FormOneViewComponent },
  { path: 'saralSanction', component: SaralSanctionComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SanctionBuildingPlanRoutingModule { }



