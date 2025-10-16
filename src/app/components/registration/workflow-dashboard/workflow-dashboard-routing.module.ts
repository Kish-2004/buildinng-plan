import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssistantArchitectDashboardComponent } from './assistant-architect-dashboard/assistant-architect-dashboard.component';
import { WorkflowDashboardComponent } from './workflow-dashboard.component';
import { SuccessComponent } from './success/success.component';

const routes: Routes = [
  { path: '', component: WorkflowDashboardComponent },
  { path: 'aa-dashboard', component: AssistantArchitectDashboardComponent },
  { path: 'success', component: SuccessComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkflowDashboardRoutingModule { }
