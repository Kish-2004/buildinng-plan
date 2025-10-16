import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { AdditionAlterationDashboardComponent } from './addition-alteration-dashboard/addition-alteration-dashboard.component';
import { AdditionAlterationFormOneComponent } from './addition-alteration-form-one/addition-alteration-form-one.component';
import { AdditionAlterationRoutingModule } from './addition-alteration-routing.module';
import { ReviseDashboardModule } from '../revise-dashboard/revise-dashboard.module';
import { AdditionAlterationFormOneViewComponent } from './addition-alteration-form-one-view/addition-alteration-form-one-view.component';
import { AdditionAlterationFormTwoComponent } from './addition-alteration-form-two/addition-alteration-form-two.component';
import { NocFormsModule } from '../noc-forms/noc-forms.module';
import { AdditonAlterationFormTwoViewComponent } from './additon-alteration-form-two-view/additon-alteration-form-two-view.component';

import { AdditionAlterationReferBackSubmitComponent } from './addition-alteration-refer-back-submit/addition-alteration-refer-back-submit.component';
import { AdditionReferScdComponent } from './addition-refer-scd/addition-refer-scd.component';

@NgModule({
    declarations: [
        AdditionAlterationDashboardComponent,
        AdditionAlterationFormOneComponent,
        AdditionAlterationFormOneViewComponent,
        AdditionAlterationFormTwoComponent,
        AdditonAlterationFormTwoViewComponent,
        AdditionAlterationReferBackSubmitComponent,
        AdditionReferScdComponent
    ],
    imports: [
        CommonModule,
        AngularMaterialModule,
        QCommonModule,
        FormsModule,
        ReactiveFormsModule,
        SharedModulesModule, 
        AdditionAlterationRoutingModule,    
        ReviseDashboardModule,
        NocFormsModule,
    ]
})
export class AdditionAlterationModule { }
