import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OwnerRegistrationComponent } from './owner-registration/owner-registration.component';
import { PropertyOwnerRoutingModule } from './property-owner-routing.modules';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { LoginModule } from '../login/login.module';
import { QCommonModule } from '../q-common/q-common.module';
import { OwnerDashboardComponent } from './owner-dashboard/owner-dashboard.component';
import { FireNocComponent } from './fire-noc/fire-noc.component';
import { OwnerViewComponent } from './owner-view/owner-view.component';
import { FireNocViewComponent } from './fire-noc-view/fire-noc-view.component';
import { MatSelectFilterModule } from 'mat-select-filter';
import { ChangeArchitectComponent } from './change-architect/change-architect.component';
import { CommonDashboardComponent } from './common-dashboard/common-dashboard.component';
import { OwnerCommonComponent } from './owner-common/owner-common.component';
import { OwnerTempViewComponent } from './owner-temp-view/owner-temp-view.component';



@NgModule({
  declarations: [
    OwnerRegistrationComponent,
    OwnerDashboardComponent,
    FireNocComponent,
    OwnerViewComponent,
    FireNocViewComponent,
    ChangeArchitectComponent,
    CommonDashboardComponent,
    OwnerCommonComponent,
    OwnerTempViewComponent
  ],
  imports: [
    CommonModule,
    PropertyOwnerRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModulesModule,
    LoginModule,
    MatSelectFilterModule
  ]
})
export class PropertyOwnerModule { }
