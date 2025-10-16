import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
@Component({
  selector: 'app-loading-popup',
  templateUrl: './loading-popup.component.html',
  styleUrls: ['./loading-popup.component.scss']
})
export class LoadingPopupComponent {
  constructor(
    public dialogRef: MatDialogRef<LoadingPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) { }

  
}
