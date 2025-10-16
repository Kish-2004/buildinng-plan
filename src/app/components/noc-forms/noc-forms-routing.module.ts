import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RailwayNocFormComponent } from './railway-noc-form/railway-noc-form.component';
import { DmrcNOCComponent } from './dmrc-noc/dmrc-noc.component';
import { DuacFormComponent } from './duac-form/duac-form.component';
import { NatAuthNOCComponent } from './nat-auth-noc/nat-auth-noc.component';
import { AirPortAuthNOCComponent } from './air-port-auth-noc/air-port-auth-noc.component';
import { AirportFinalViewComponent } from './air-port-auth-noc/airport-final-view/airport-final-view.component';
import { RailwayFinalSubmitViewComponent } from './railway-noc-form/railway-final-submit-view/railway-final-submit-view.component';
import {DmrcFinalSubmitViewComponent} from './dmrc-noc/dmrc-final-submit-view/dmrc-final-submit-view.component'
import {DuacFinalViewComponent} from './duac-form/duac-final-view/duac-final-view.component'
import {NatAuthNocFinalViewComponent} from './nat-auth-noc/nat-auth-noc-final-view/nat-auth-noc-final-view.component'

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
const routes: Routes = [
  { path: 'railwayNOC', component:  RailwayNocFormComponent},
  { path: 'dmrcNOC', component:  DmrcNOCComponent},
  { path: 'duacNOC', component:  DuacFormComponent},
  { path: 'ccDjb', component:  CcDJBComponent},
  { path: 'natAuthNOC', component:  NatAuthNOCComponent},
  { path: 'airportAuthNOC', component:  AirPortAuthNOCComponent},
  { path: 'railway-noc-view', component:  RailwayFinalSubmitViewComponent},
  { path: 'dmrc-noc-view', component:  DmrcFinalSubmitViewComponent},
  { path: 'aai-noc-view', component:  AirportFinalViewComponent},
  { path: 'duac-noc-view', component:  DuacFinalViewComponent},
  { path: 'djb-noc-view', component:  CcDjbViewComponent},
  { path: 'asi-final-view', component:  NatAuthNocFinalViewComponent},
  { path: 'hccNOC', component:  HccNOCComponent},
  { path: 'hcc-noc-view', component:  HccFinalViewComponent},
  { path: 'cifNOC', component:  CifNOCComponent},
  { path: 'cif-noc-view', component:  CifFinalViewComponent},
  { path: 'dfsNOC', component:  DfsNOCComponent},
  { path: 'dfs-noc-view', component:  DfsFinalViewComponent},
  { path: 'djbNOC', component:  DjbNOCComponent},
  { path: 'djb-noc-view-W', component:  DjbFinalViewComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NocFormsRoutingModule { }
