import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
//import { RegistrationService } from '../../registration/registration.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-fire-noc-payment',
  templateUrl: './fire-noc-payment.component.html',
  styleUrls: ['./fire-noc-payment.component.scss']
})
export class FireNocPaymentComponent {
  getPaymentStatus: boolean = false;
  paymentStatusId:any;
  ownersDetails: any;
  paymentStatusCode: any;
  planGenId: any;
  constructor(//public registrationService:RegistrationService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private mcdService: McdService, private route: ActivatedRoute,){
      this.route.params.subscribe(params => {
        this.planGenId=params['planGenId'];
      });
        // this.paymentStatusId =this.registrationService.paymentFormStatus
    }
    ngOnInit(){
     // console.log("paymentStatus-------------------------->",this.paymentStatusId)
     this.ownersData(this.planGenId)
    }

    ownersData(genId: any) {
      let url = API_PATH.fireNOC.ownerData;
      let parms={
        "planGenId":genId
      }
      //console.log(url);
      this.mcdService.getService(url,parms)
        .subscribe(
          (res: any) => {
           // console.log(res);
           setTimeout(() => {
             //this.spinerLoader = false;
           }, 1000);
           const splitdob = res[0].ownerDob.split('T')
           res[0].ownerDob = splitdob[0]
           this.ownersDetails = res[0];
           this.paymentStatus(this.ownersDetails.paymentStatusId)
           this.fireNocStatusData(this.ownersDetails?.['status']);
          }
        )
    }

    fireNocStatusDetails: any;
 fireNocStatusData(genId: any) {
   let url = API_PATH.fireNOC.fireNocStatus;
   console.log("gen id----------------------------->",genId)
   let parms={
     "statusId":genId
   }
   this.mcdService.getService(url,parms)
     .subscribe(
       (res: any) => {
        this.fireNocStatusDetails = res[0];
        console.log("data we got:   "+this.fireNocStatusDetails);
         console.log("data we got:   "+this.fireNocStatusDetails);
       }
     )
 }

  paymentStatus(value: string) {
    debugger
    console.log("value====",value);
    console.log("this.fireNocStatusDetails.dfsStatusId--------------------->",this.fireNocStatusDetails)
    setTimeout(() => {
    if (value == null || (value == '138' && this.ownersDetails?.['status'] == '90003')) {
      this.getPaymentStatus = true;
    }
   // this.getPaymentStatus = value === null || value === '138';
    this.mcdService.setPaymentStatus(value)

    console.log("getPaymentStatus=====", this.getPaymentStatus)
    this.cdr.detectChanges();
  }, 0);
  }
}
