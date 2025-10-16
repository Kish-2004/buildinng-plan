import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormOneViewComponent } from './form-one-view/form-one-view.component';
import { ShowReferbackComponent } from '../../dashboard/upto-500-building-plan/showReferback/showReferback.component';
import { UptoReleaseComponent } from '../../dashboard/upto-500-building-plan/upto-release/upto-release.component';
import { FullFormViewComponent } from '../../full-form-view/full-form-view.component';
import { CafTwoSubmitComponent } from '../../common-components/caf-two-submit/caf-two-submit.component';



const routes: Routes = [
  { path: 'fullForm', component: FullFormViewComponent },
  { path: 'FormOneview', component: FormOneViewComponent },
  { path: 'error/:id', component: FormOneViewComponent },
  { path: 'showReferback/:id', component: ShowReferbackComponent },
  { path: 'release', component: UptoReleaseComponent },
  { path: 'formTwo', component: CafTwoSubmitComponent}

  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Upto500BuildingPlanRoutingModule { }
