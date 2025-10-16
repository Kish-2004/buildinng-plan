import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { FormOneComponent } from './form-one/form-one.component';
// import { FormTwoComponent } from './form-two/form-two.component';
import { FormOneSuccessComponent } from './form-one-success/form-one-success.component';
import { UptoSanctionComponent } from './upto-sanction/upto-sanction.component';
import { UptoReleaseComponent } from './upto-release/upto-release.component';
import { FullFormViewComponent } from '../../full-form-view/full-form-view.component';
import { CafOneSubmitComponent } from '../../common-components/caf-one-submit/caf-one-submit.component';
import { CafTwoSubmitComponent } from '../../common-components/caf-two-submit/caf-two-submit.component';
import { ShowReferbackComponent } from './showReferback/showReferback.component';
const routes: Routes = [
  { path: 'formOne', component: CafOneSubmitComponent },
  { path: 'formTwo', component: CafTwoSubmitComponent },
  { path: 'success/:id', component: FormOneSuccessComponent },
  { path: 'saralSanction', component: UptoSanctionComponent },
  { path: 'release', component: UptoReleaseComponent },
  { path: 'viewFormOne/:id', component: FormOneSuccessComponent },
  { path: 'error/:id', component: FormOneSuccessComponent },
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'showReferback/:id', component: ShowReferbackComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Upto500BuildingPlanRoutingModule { }
