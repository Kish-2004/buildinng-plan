import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { FireNOCComponent } from "./fire-noc/fire-noc.component";
import { FireNOCViewComponent } from "./fire-noc-view/fire-noc-view.component";
import { FireNocPaymentFormComponent } from "./fire-noc-payment-form/fire-noc-payment-form.component";
import { FireNocPaymentResponseComponent } from "./fire-noc-payment-response/fire-noc-payment-response.component";
import { FireNocPaymentSuccessComponent } from "./fire-noc-payment-success/fire-noc-payment-success.component";
import { FireNocDashboardComponent } from "./fire-noc-dashboard/fire-noc-dashboard.component";
import { FireNocPaymentComponent } from "./fire-noc-payment/fire-noc-payment.component";

const routes: Routes = [
    { path: 'fire-noc/:planGenId', component: FireNOCComponent },
    { path: 'fire-noc-dashboard', component:FireNocDashboardComponent},
    //     children: [
    //         {
    //           path: 'view/:planGenId', component:FireNOCViewComponent
    //         }
    //     ]
    // },
    { path: 'fire-noc-dashboard/view/:planGenId', component:FireNOCViewComponent},
    //{ path: 'fire-noc/payment', component:FireNocPaymentFormComponent},
    { path: 'payment-fire-noc/payment', component:FireNocPaymentFormComponent},
    { path: 'dfs-fire-noc/response', component:FireNocPaymentResponseComponent},
    { path: 'dfs-fire-noc/payment/success', component:FireNocPaymentSuccessComponent},
    { path: 'fire-noc-payment/:planGenId', component:FireNocPaymentComponent},
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
  })
  export class FireNOCRoutingModule { }