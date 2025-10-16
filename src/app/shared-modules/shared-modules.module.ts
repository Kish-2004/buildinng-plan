import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SelectConfirmDocumentComponent } from '../components/common-components/select-confirm-document/select-confirm-document.component';
import { CafOneViewComponent } from '../components/common-components/caf-one-view/caf-one-view.component';
import { CafTwoViewComponent } from '../components/common-components/caf-two-view/caf-two-view.component';
import { AngularMaterialModule } from '../angular-material.module';
import { QCommonModule } from '../components/q-common/q-common.module';
import { FormsModule } from '@angular/forms'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CafOneSubmitComponent } from '../components/common-components/caf-one-submit/caf-one-submit.component';
import { CafTwoSubmitComponent } from '../components/common-components/caf-two-submit/caf-two-submit.component';
import { SanctionPageOneComponent } from '../components/common-components/sanction-page-one/sanction-page-one.component';
import { LoadingPopupComponent } from '../components/common-components/loading-popup/loading-popup.component';

import { ReleasePageComponent } from '../components/common-components/release-page/release-page.component';
import { FullFormViewComponent } from '../components/full-form-view/full-form-view.component';
import { ChangePasswordComponent } from '../components/common-components/chnagePassword/chnagePassword.component';
import { CancelChallanComponent } from '../components/common-components/cancel-challan/cancel-challan.component';
import {UppercaseInputDirective} from '../derective/uppercase-input.directive'
import { NocviewComponent } from '../components/common-components/nocview/nocview.component';
import { NocFormsModule } from '../components/noc-forms/noc-forms.module';
import { SearchDataByReqIDComponent } from '../components/common-components/searchDataByReqID/searchDataByReqID.component';
import { SearchDropdownPipe } from '../services/searchDropdown.pipe';
import { PaymentReciptDownloadComponent } from '../components/common-components/paymentReciptDownload/paymentReciptDownload.component';
import { WorkFlowHistoryComponent } from '../components/common-components/workFlowHistory/workFlowHistory.component';
import { SearchByUserComponent } from '../components/common-components/search-by-user/search-by-user.component';
import { DeemdWorkFlowComponent } from '../components/common-components/deemdWorkFlow/deemdWorkFlow.component';
import { PlinthObservationComponent } from '../components/common-components/plinth/plinth-observation/plinth-observation.component';
import { PlinthObservationViewComponent } from '../components/common-components/plinth/plinth-observation/plinth-observation-view/plinth-observation-view.component';
import { PlinthAppliedViewComponent } from '../components/common-components/plinth/plinth-intimation/plinth-applied-view/plinth-applied-view.component';
import { CompletionInspectionFormComponent } from '../components/common-components/completionInspectionForm/completionInspectionForm/completionInspectionForm.component';
import { CompletionInspectionViewComponent } from '../components/common-components/completionInspectionForm/completionInspectionView/completionInspectionView.component';
import { SaralSanctionComponent } from '../components/common-components/saral-sanction/saral-sanction.component';
import { CompletionNocViewComponent } from '../components/common-components/completionInspectionForm/completionNocView/completionNocView.component';
import { CompletionPermitFeetableComponent } from '../components/common-components/completionInspectionForm/completionPermitFeetable/completionPermitFeetable.component';
import { UpdateCompletionAmountComponent } from '../components/common-components/completionInspectionForm/updateCompletionAmount/updateCompletionAmount.component';
import { CompletionPlanFeeComponent } from '../components/common-components/completionInspectionForm/completionPlanFee/completionPlanFee.component';
import { CommonFooterComponent } from '../components/common-components/common-footer/common-footer.component';
import { CommonHeaderComponent } from '../components/common-components/common-header/common-header.component';
import { SearchByLoginComponent } from '../components/common-components/search-by-login/search-by-login.component';


// import { ReversePipe } from '../services/reverse.pipe';


@NgModule({
  declarations: [
    SelectConfirmDocumentComponent,
    CafOneViewComponent,
    CafTwoViewComponent,
    CafOneSubmitComponent,    
    CafTwoSubmitComponent,
    SanctionPageOneComponent,
    LoadingPopupComponent,
    SaralSanctionComponent,
    ReleasePageComponent,
    FullFormViewComponent,
    ChangePasswordComponent,
    CancelChallanComponent,
    UppercaseInputDirective,
    NocviewComponent,
    SearchDataByReqIDComponent,
    SearchDropdownPipe,
    PaymentReciptDownloadComponent,
    WorkFlowHistoryComponent,
    SearchByUserComponent,
    DeemdWorkFlowComponent,
    PlinthObservationComponent,
    PlinthObservationViewComponent,
    PlinthAppliedViewComponent,
    CompletionInspectionFormComponent,
    CompletionNocViewComponent,
    CompletionInspectionViewComponent,
    CompletionPermitFeetableComponent,
    UpdateCompletionAmountComponent,
    CompletionPlanFeeComponent,
    CommonFooterComponent,
    CommonHeaderComponent,
    SearchByLoginComponent
  
  ],
  imports: [
    CommonModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    MatProgressSpinnerModule,
    NocFormsModule,
  ],
  exports: [
    SelectConfirmDocumentComponent,
    CafOneViewComponent,
    CafTwoViewComponent,
    CafOneSubmitComponent,
    CafTwoSubmitComponent,
    SanctionPageOneComponent,
    LoadingPopupComponent,
    SaralSanctionComponent,
    ReleasePageComponent,
    FullFormViewComponent,
    ChangePasswordComponent,
    NocviewComponent,
    SearchDataByReqIDComponent,
    SearchDropdownPipe,
    PaymentReciptDownloadComponent,
    WorkFlowHistoryComponent,
    DeemdWorkFlowComponent,
    SearchByUserComponent,
    PlinthObservationComponent,
    PlinthObservationViewComponent,
    PlinthAppliedViewComponent,
    CompletionInspectionFormComponent,
    CompletionNocViewComponent,
    CompletionInspectionViewComponent,
    CompletionPermitFeetableComponent,
    UpdateCompletionAmountComponent,
    CompletionPlanFeeComponent,
    CommonFooterComponent,
    CommonHeaderComponent
  ]
})
export class SharedModulesModule { }
