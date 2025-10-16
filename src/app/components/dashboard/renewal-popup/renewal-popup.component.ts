import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-renewal-popup',
  templateUrl: './renewal-popup.component.html',
  styleUrls: ['./renewal-popup.component.scss']
})
export class RenewalPopupComponent {
  checkExpiry: boolean = false;

  constructor(private service: McdService,
    private route: ActivatedRoute,
    public dialog: MatDialog,
    private router: Router,
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public modalData: any) {

  }
  ngOnInit(){
    this.CheckUserExpiry()
  }

  CheckUserExpiry(){
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    let loginId = user?.mcdApplicationUser?.loginId;
    const linkref = `?loginId=${loginId}`;
   let apiUrl = `${API_PATH.Registration.checkRegistrationExpiry}${linkref}`;
    this.service.getViewEng(apiUrl).subscribe((res:any)=>{
       this.checkExpiry = res.data
    })
  
}


  proceed() {
    this.dialog?.closeAll();
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
     if(user?.mcdApplicationUser?.loginId.startsWith("se")){
      this.router.navigate(['main/user-renewal/','SE']);
     }
     else if((user?.mcdApplicationUser?.loginId.startsWith("ca") || user?.mcdApplicationUser?.loginId.startsWith("CA"))){
      this.router.navigate(['main/user-renewal/','Architect']);
     }
     else if((user?.mcdApplicationUser?.loginId.startsWith("e") || user?.mcdApplicationUser?.loginId.startsWith("E") )){
      this.router.navigate(['main/user-renewal/','Engineer']);
     }
     else if(!user?.mcdApplicationUser?.loginId.startsWith("se")){
      this.router.navigate(['main/user-renewal/','Supervisor']);
     }
  }

  getClose() {
    this.dialog?.closeAll();
  }

}
