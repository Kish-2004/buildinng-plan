import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { Location } from '@angular/common';
import { McdService } from 'src/app/services/mcd.service';

@Component({
  selector: 'app-cancel-challan',
  templateUrl: './cancel-challan.component.html',
  styleUrls: ['./cancel-challan.component.scss']
})
export class CancelChallanComponent {
  constructor(
    public dialogRef: MatDialogRef<CancelChallanComponent>,
    private service: McdService, private readonly location: Location,
    @Inject(MAT_DIALOG_DATA) public data: any) { }

    cancelChallan(){
      this.service.postService(API_PATH.cancelChallan, this.data).subscribe((res)=>{
        console.log("cancelChallancancelChallan", res);
        this.location.back();
      })
    }
  onNoClick(): void {
    this.dialogRef.close({
  
    });
  }

}
