import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SaralReleaseComponent } from '../../dashboard/saral-building-plan/saral-release/saral-release.component';
import { FullFormViewComponent } from '../../full-form-view/full-form-view.component';
import { FormOneViewComponent } from './form-one-view/form-one-view.component';
import { ShowReferbackComponent } from '../../dashboard/saral-building-plan/showReferback/showReferback.component';
import { CafTwoSubmitComponent } from '../../common-components/caf-two-submit/caf-two-submit.component';

const routes: Routes = [
  { path: 'FormOneview', component: FormOneViewComponent },
  { path: 'error/:id', component: FormOneViewComponent },
  { path: 'release', component: SaralReleaseComponent },
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'showReferback/:id', component: ShowReferbackComponent },
  { path: 'formTwo', component: CafTwoSubmitComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaralBuildingPlanRoutingModule { }
