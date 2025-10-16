import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QCommonComponent } from './q-common.component';

const routes: Routes = [
  // { path: '', component: QCommonComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QCommonRoutingModule { }
