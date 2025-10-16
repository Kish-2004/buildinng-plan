import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SearchFormReleaseListComponent } from './searchFormReleaseList/searchFormReleaseList.component';

const routes: Routes = [
  {path:'', component:SearchFormReleaseListComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlanReleaseListRoutingModule { }
