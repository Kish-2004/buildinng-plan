import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdditionAlterationDashboardComponent } from './addition-alteration-dashboard/addition-alteration-dashboard.component';
import { AdditionAlterationFormOneComponent } from './addition-alteration-form-one/addition-alteration-form-one.component';
import { AdditionAlterationFormOneViewComponent } from './addition-alteration-form-one-view/addition-alteration-form-one-view.component';
import { AdditionAlterationFormTwoComponent } from './addition-alteration-form-two/addition-alteration-form-two.component';
import { AdditonAlterationFormTwoViewComponent } from './additon-alteration-form-two-view/additon-alteration-form-two-view.component';
import { SelectConfirmDocumentComponent } from '../common-components/select-confirm-document/select-confirm-document.component';
import { AdditionAlterationReferBackSubmitComponent } from './addition-alteration-refer-back-submit/addition-alteration-refer-back-submit.component';
import { AdditionReferScdComponent } from './addition-refer-scd/addition-refer-scd.component';

const routes: Routes = [
{
  path: '',
  component: AdditionAlterationDashboardComponent, // e.g., /addition-alteration
},
{
  path: 'form-one',
  component: AdditionAlterationFormOneComponent
},
{
  path: 'form-one-view',
  component: AdditionAlterationFormOneViewComponent
},
{
  path: 'form-two',
  component: AdditionAlterationFormTwoComponent
},
{
  path: 'form-two-view',
  component: AdditonAlterationFormTwoViewComponent
},  
{ 
  path: 'viewConfirmDocument',
  component: SelectConfirmDocumentComponent 
},
{ 
  path: 'referBackSubmit',
  component: AdditionAlterationReferBackSubmitComponent 
},
{ 
  path: 'referBackScd',
  component: AdditionReferScdComponent 
},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdditionAlterationRoutingModule {}
