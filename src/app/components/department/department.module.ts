import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DepartmentRoutingModule } from './department-routing.module';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { QCommonModule } from '../q-common/q-common.module';
import { FormsModule } from '@angular/forms';
import { SharedModulesModule } from 'src/app/shared-modules/shared-modules.module';
import { PageOneComponent } from './page-one/page-one.component';
import { DepartmentDashboardComponent } from './department-dashboard/department-dashboard.component';
import { SuccessComponent } from './success/success.component';
import { SelectViewDocumentComponent } from './select-view-document/select-view-document.component';
import { FeeUpdateComponent } from './fee-update/fee-update.component';
import { TownLawPlanComponent } from './town-law-plan/town-law-plan.component';
import { SearchComponent } from './search/search.component';
import { AdminSearchComponent } from './admin-search/admin-search.component';
import { CompletionAmountUpdateComponent } from './completionAmountUpdate/completionAmountUpdate.component';
import { DebarprofessionalComponent } from './debarprofessional/debarprofessional.component';
import { DebarProfessionalPopupComponent } from './debarprofessional/debar-professional-popup/debar-professional-popup.component';
import { UserProfileComponent } from './debarprofessional/user-profile/user-profile.component';
import { DebarProfessionalDashboardComponent } from './debarprofessional/debar-professional-dashboard/debar-professional-dashboard.component';
import { MatSelectFilterModule } from 'mat-select-filter';





@NgModule({
  declarations: [
    PageOneComponent,
    DepartmentDashboardComponent,
    SuccessComponent,
    SelectViewDocumentComponent,
    FeeUpdateComponent,
    TownLawPlanComponent,
    SearchComponent,
    AdminSearchComponent,
    CompletionAmountUpdateComponent,
    DebarprofessionalComponent,
    DebarProfessionalPopupComponent,
    UserProfileComponent,
    DebarProfessionalDashboardComponent,
  ],
  imports: [
    CommonModule,
    DepartmentRoutingModule,
    AngularMaterialModule,
    QCommonModule,
    FormsModule,
    SharedModulesModule,
    MatSelectFilterModule

  ]
})
export class DepartmentModule { }
