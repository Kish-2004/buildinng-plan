import {
  NgModule
} from '@angular/core';
import {
  BrowserModule
} from '@angular/platform-browser';
import {
  AngularMaterialModule
} from './angular-material.module';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import {
  AppRoutingModule
} from './app-routing.module';
import {
  AppComponent
} from './app.component';
import {
  QCommonModule
} from './components/q-common/q-common.module';
import {
  LoggedInComponent
} from './logged-in/logged-in.component';
import {
  NotFoundComponent
} from './not-found/not-found.component';
import {
  NotLoggedInComponent
} from './not-logged-in/not-logged-in.component';
import {
  ToastModule
} from 'primeng/toast';
import {
  HeaderComponent
} from './not-logged-in/header/header.component';
import {
  FooterComponent
} from './not-logged-in/footer/footer.component';
import {
  BrowserAnimationsModule
} from '@angular/platform-browser/animations';
import {
  HttpClientModule,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import {
  AuthInterceptorService
} from './interceptors/auth-interceptor.service';
import {
  PaymentFormComponent
} from './components/payment-form/payment-form.component';
import {
  ResponseComponent
} from './components/response/response.component'
import { PaymemtSuccessComponent } from './components/paymemt-success/paymemt-success.component';
import { MatTabsModule } from '@angular/material/tabs';
import { DatePipe } from '@angular/common'
import { MAT_DATE_LOCALE } from '@angular/material/core'
import { BnNgIdleService } from 'bn-ng-idle';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AdditionAlterationModule } from './components/addition-alteration/AdditionAlterationModule';
import { BuildingPlanComponent } from './components/building-plan/building-plan.component';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@NgModule({
  declarations: [
    AppComponent,
    LoggedInComponent,
    NotFoundComponent,
    NotLoggedInComponent,
    HeaderComponent,
    FooterComponent,
    PaymentFormComponent,
    ResponseComponent,
    PaymemtSuccessComponent,
    BuildingPlanComponent,
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    AngularMaterialModule,
    QCommonModule,
    MatTabsModule,
    ToastModule,
    MatSnackBarModule,
    AdditionAlterationModule,
    MatToolbarModule,
    MatGridListModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [DatePipe,BnNgIdleService, {
    provide: [HTTP_INTERCEPTORS, {provide: LocationStrategy, useClass: HashLocationStrategy}],
    useClass: AuthInterceptorService,
    multi: true,

  },
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
