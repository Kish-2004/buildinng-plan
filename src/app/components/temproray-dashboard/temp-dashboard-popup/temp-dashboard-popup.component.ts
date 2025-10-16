import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';

@Component({
  selector: 'app-temp-dashboard-popup',
  templateUrl: './temp-dashboard-popup.component.html',
  styleUrls: ['./temp-dashboard-popup.component.scss']
})
export class TempDashboardPopupComponent {

  constructor(@Inject(MAT_DIALOG_DATA) public modalData: any,
  public dialog: MatDialog,
  private mcdService: McdService,
  private fb: FormBuilder,
  private router: Router
  ){

  }

  getClose() {
    this.dialog?.closeAll();
  }
  selectRequestType(event:any){
    console.log('event----------------------',event)
   //this.router.nagitive(['/main/dashboard/saralBuildingPlan'])
   this.mcdService.tempId = this.modalData.responseData
   this.getClose()
   if(event.value == 'saral'){
   this.router.navigate(['/main/dashboard/saralBuildingPlan'])
   }
   else if(event.value == 'sanction'){
    this.router.navigate(['/main/dashboard/sanctionBuildingPlan/formOne'])
   }
   else if(event.value == 'upto500'){
    this.router.navigate(['/main/dashboard/upto500BuildingPlan/formOne'])
   }
  }
}
