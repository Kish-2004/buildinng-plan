import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { OwnerRegistrationComponent } from "./owner-registration/owner-registration.component";
import { OwnerViewComponent } from "./owner-view/owner-view.component";
import { FireNocComponent } from "./fire-noc/fire-noc.component";
import { OwnerDashboardComponent } from "./owner-dashboard/owner-dashboard.component";
import { FireNocViewComponent } from "./fire-noc-view/fire-noc-view.component";

const routes: Routes = [
    { path: '', component: OwnerRegistrationComponent },
    { path: 'view', component: OwnerViewComponent },
    { path: ':id', component: OwnerViewComponent },
    {path: 'fire-noc', component: FireNocComponent },
    {path: 'fire-noc/view/:id', component: FireNocViewComponent },
    {path: 'dashboard', component: OwnerDashboardComponent}
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
  })
  export class PropertyOwnerRoutingModule { }