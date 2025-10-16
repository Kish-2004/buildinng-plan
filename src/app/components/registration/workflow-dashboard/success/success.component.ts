import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-success',
  templateUrl: './success.component.html',
  styleUrls: ['./success.component.scss']
})
export class SuccessComponent {
  @HostListener('window:beforeunload', ['$event'])
  unloadNotification($event: any) {
          $event.returnValue =true;
  }
  user = JSON.parse(localStorage.getItem('userData') || "{}");
  isRegistrationType:boolean=false;
  ngOnInit() {
     if(this.user.role.includes('22-97')||this.user.role.includes('22-96')||this.user.role.includes('22-95')||this.user.role.includes('22-94')||this.user.role.includes('22-93')){
      this.isRegistrationType=true;
     }else{
      this.isRegistrationType=false;
     }
  }
}
