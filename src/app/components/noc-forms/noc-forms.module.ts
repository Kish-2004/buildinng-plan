import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RailwayNocFormComponent } from './railway-noc-form/railway-noc-form.component';
import { NatAuthNOCComponent } from './nat-auth-noc/nat-auth-noc.component';
import { DuacFormComponent } from './duac-form/duac-form.component';
import { DmrcNOCComponent } from './dmrc-noc/dmrc-noc.component';
import { AirPortAuthNOCComponent } from './air-port-auth-noc/air-port-auth-noc.component';
import { NocFormsRoutingModule } from './noc-forms-routing.module';
import { RailwayFinalSubmitViewComponent } from './railway-noc-form/railway-final-submit-view/railway-final-submit-view.component';
import { DmrcFinalSubmitViewComponent } from './dmrc-noc/dmrc-final-submit-view/dmrc-final-submit-view.component';
import { AirportFinalViewComponent } from './air-port-auth-noc/airport-final-view/airport-final-view.component';
import { DuacFinalViewComponent } from './duac-form/duac-final-view/duac-final-view.component';
import { NatAuthNocFinalViewComponent } from './nat-auth-noc/nat-auth-noc-final-view/nat-auth-noc-final-view.component';

import { CcDJBComponent } from './ccDJB/ccDJB.component';
import { CcDjbViewComponent } from './ccDJB/ccDjbView/ccDjbView.component';
import { HccNOCComponent } from './hcc-noc/hcc-noc.component';
import { HccFinalViewComponent } from './hcc-noc/hcc-final-view/hcc-final-view.component';
import { CifNOCComponent } from './cif-noc/cif-noc.component';
import { CifFinalViewComponent } from './cif-noc/cif-final-view/cif-final-view.component';
import { DfsNOCComponent } from './dfs-noc/dfs-noc.component';
import { DfsFinalViewComponent } from './dfs-noc/dfs-final-view/dfs-final-view.component';
import { DjbNOCComponent } from './djb-noc/djb-noc.component';
import { DjbFinalViewComponent } from './djb-noc/djb-final-view/djb-final-view.component';
@NgModule({
  declarations: [
    RailwayNocFormComponent,
    NatAuthNOCComponent,
    DuacFormComponent,
    DmrcNOCComponent,
    AirPortAuthNOCComponent,
    RailwayFinalSubmitViewComponent,
    DmrcFinalSubmitViewComponent,
    AirportFinalViewComponent,
    DuacFinalViewComponent,
    NatAuthNocFinalViewComponent,
    CcDJBComponent,
    CcDjbViewComponent,
    HccNOCComponent,
    HccFinalViewComponent,
    CifNOCComponent,  
    CifFinalViewComponent,
    DfsNOCComponent,
    DfsFinalViewComponent,
    DjbNOCComponent,
    DjbFinalViewComponent,
  ],
  imports: [
    NocFormsRoutingModule,
    CommonModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    MatProgressSpinnerModule,
  ],
  exports: [
    RailwayNocFormComponent,
    NatAuthNOCComponent,
    DuacFormComponent,
    DmrcNOCComponent,
    AirPortAuthNOCComponent,
    DmrcFinalSubmitViewComponent,
    RailwayFinalSubmitViewComponent,
    AirportFinalViewComponent,
    DuacFinalViewComponent,
    NatAuthNocFinalViewComponent,
    CcDJBComponent,
    CcDjbViewComponent,
    HccNOCComponent,
    HccFinalViewComponent,
    CifFinalViewComponent, 
    CifNOCComponent,
    DfsNOCComponent,
    DfsFinalViewComponent,
    DjbFinalViewComponent, 
  ]
})
export class NocFormsModule { }
