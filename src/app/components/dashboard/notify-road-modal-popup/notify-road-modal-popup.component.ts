import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-notify-road-modal-popup',
  templateUrl: './notify-road-modal-popup.component.html',
  styleUrls: ['./notify-road-modal-popup.component.scss']
})
export class NotifyRoadModalPopupComponent {

  

  constructor(
    public dialogRef: MatDialogRef<NotifyRoadModalPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) { }

  onNoClick(): void {
    this.dialogRef.close({
  
    });
  }

}
