import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SaralSanctionComponent } from '../saral-building-plan/saral-sanction/saral-sanction.component';
import { RevisedFormViewComponent } from './revised-form-view/revised-form-view.component';


import { SaralReviseDashboardComponent } from './saral-revise-dashboard.component';
import { SaralReviseReApplyComponent } from './saral-revise-re-apply/saral-revise-re-apply.component';
import { SaralReviseReleaseComponent } from './saral-revise-release/saral-revise-release.component';
import { SaralReviseSuccessComponent } from './saral-revise-success/saral-revise-success.component';
import {SaralReleaseComponent} from '../saral-building-plan/saral-release/saral-release.component'
import { FullFormViewComponent } from '../../full-form-view/full-form-view.component';
const routes: Routes = [
  { path: '', component: SaralReviseDashboardComponent },
  { path: 'revise-details', component: SaralReviseReleaseComponent },
  { path: 're-apply', component: SaralReviseReApplyComponent },
  { path: 'success', component: SaralReviseSuccessComponent },
  { path: 'Revised', component: SaralSanctionComponent },
  { path: 'formSubmitView', component: RevisedFormViewComponent },
  { path: 'error', component: SaralReviseSuccessComponent },  
  { path: 'release', component: SaralReleaseComponent },
  { path: 'fullForm', component: FullFormViewComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SaralReviseDashboardRoutingModule { }
