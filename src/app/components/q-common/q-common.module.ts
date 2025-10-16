import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QCommonRoutingModule } from './q-common-routing.module';
import { QCommonComponent } from './q-common.component';
import { SideMenuComponent } from './side-menu/side-menu.component';
import { AngularMaterialModule } from 'src/app/angular-material.module';
import { FooterComponent } from './footer/footer.component';

import { MenubarModule } from 'primeng/menubar';
import { PanelMenuModule } from 'primeng/panelmenu';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatStepperModule } from '@angular/material/stepper';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { ProgressBarModule } from 'primeng/progressbar';
import { SidebarModule } from 'primeng/sidebar';
import { TableModule } from 'primeng/table';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { TabViewModule } from 'primeng/tabview';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSidenavModule } from '@angular/material/sidenav';

import { PaginatorModule } from 'primeng/paginator';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

import { TabMenuModule } from 'primeng/tabmenu';

import { DialogModule } from 'primeng/dialog';
import { AccordionModule } from 'primeng/accordion';

import { CalendarModule } from 'primeng/calendar';
import { MatIconModule } from '@angular/material/icon';


import { TooltipModule } from 'primeng/tooltip';



import { SplitButtonModule } from 'primeng/splitbutton';
import { MatToolbarModule } from '@angular/material/toolbar';


import { DropdownModule } from 'primeng/dropdown';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { GalleriaModule } from 'primeng/galleria';


@NgModule({
  declarations: [
    QCommonComponent,
    SideMenuComponent,
    FooterComponent,
  ],
  imports: [
    CommonModule,
    QCommonRoutingModule,
    AngularMaterialModule,

    FormsModule,
    MenubarModule,
    PanelMenuModule,
    TableModule,
    ButtonModule,
    SidebarModule,
    CheckboxModule,
    MatMenuModule,
    ProgressBarModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatInputModule,
    MatSelectModule,
    RadioButtonModule,
    ConfirmDialogModule,
    TabViewModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatExpansionModule,
    MatSidenavModule,
    PaginatorModule,
    MatSlideToggleModule,

    TabMenuModule,
    DialogModule,
    AccordionModule,
    CalendarModule,
    TooltipModule,
    SplitButtonModule,
    MatToolbarModule,
    DropdownModule,
    InputTextareaModule,
    MatDividerModule,
    GalleriaModule,
  ],
  exports: [
    SideMenuComponent,

    FormsModule,
    MenubarModule,
    PanelMenuModule,
    TableModule,
    ButtonModule,
    SidebarModule,
    CheckboxModule,
    MatMenuModule,
    ProgressBarModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatInputModule,
    MatSelectModule,
    RadioButtonModule,
    ConfirmDialogModule,
    TabViewModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatExpansionModule,
    MatSidenavModule,
    PaginatorModule,
    MatSlideToggleModule,
    MatToolbarModule,
    TabMenuModule,
    DialogModule,
    AccordionModule,
    CalendarModule,
    TooltipModule,
    SplitButtonModule,
    FooterComponent,
    DropdownModule,
    InputTextareaModule,
    MatDividerModule,
    GalleriaModule,
  ]
})
export class QCommonModule { }
