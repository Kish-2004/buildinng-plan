import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import {
  McdService
} from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { imgData } from '../../../CONSTANTS/paymentConstant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { tap } from 'rxjs';

@Component({
  selector: 'app-completionPermitFee',
  templateUrl: './completionPermitFee.component.html',
  styleUrls: ['./completionPermitFee.component.scss']
})
export class CompletionPermitFeeComponent implements OnInit {
  riskTypeParent: any;

  @Output() riskType: EventEmitter<any> = new EventEmitter();
  STATUS: any;
  LOADING = true;
  obj: any = {};
  REQ_GEN_ID: any;
  REQ_ID: any;
  USER = JSON.parse(localStorage.getItem('userData') || "{}");
  spinerLoader!: boolean;
  isCompletion:boolean=false;
  // payment receipt genrate function
  state: any;
  apiConstant = API_PATH;
  FEE_TYPE = ''
  name = 'Payment Receipt ';
  base64 = '';
  result: any;
  yStart: any;
  getStatusType: any
  getGenID: any;
  dimdReject: boolean = false
  statusString: any;
  timeSlotOfInspection: any;
  isPlinthStatus: boolean = false;
  isPlinthOldGenId: any;
  isPlinthData:any
  getUrl: any;
  isPlinthURl:any
  isRevisedSanctionUrl: any;
  reviseDashboard: boolean = false;
  reviseDashboardRelease : boolean = false;
  showRevisedPermitFeeDetails = false;

  isCompletinSanctionUrl: any;
  completionDashboard: boolean = false;
  completionDashboardRelease : boolean = false;
  showCompletionPermitFeeDetails = false;
  // isCompletionRequest:boolean=false
  // isCompletionFindUotp500Req:boolean=false
  // isCompletionFindSaralReq:boolean=false
  requestId: any;
  linkData: any;
  moduleType=""
  viewDocumentModuleType:string='';
  fileUpload = false;
  customeFeeType:any

  constructor(private service: McdService,
    private router: Router,
    private activatedRoute: ActivatedRoute,) { }

  ngOnInit(): void {

    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqId;
    this.moduleType = queryParams.params.modID
    this.getUrl=this.activatedRoute.snapshot.routeConfig
    this.fileUpload = this.router.url.includes("revise-dashboard/revise-error") || this.router.url.includes("revise-dashboard/drawing-uploaded")
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.isCompletion=this.router.url.includes("completion")
    this.isPlinthOldGenId=this.REQ_GEN_ID
    this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      this.STATUS = res.statusId;
      this.statusString = res.statusDesc;
      this.isPlinthStatus = this.statusString.includes("Plinth")
      this.customeFeeType=this.statusString.includes("Revised");
     
      console.log("this.statusString", this.statusString.includes("Plinth"))
      console.log("res-----------", res)
    });
    this.isPlinthURl=this.getUrl.path.includes("Plinth-Details")
    console.log("getUrlgetUr,lgetUrlgetUrlgetUrl", this.getUrl);
    
    this.showRevisedPermitFeeDetails=this.router.url.includes("revise-dashboard/formView") || this.router.url.includes("under-process");
    this.isRevisedSanctionUrl=this.getUrl.path.includes("revise-Details/");
    this.isCompletinSanctionUrl=this.getUrl.path.includes("completion");
    this.reviseDashboardRelease=this.getUrl.path.includes("reviseApiLink/release") ;
    this.completionDashboardRelease=this.getUrl.path.includes("completion") ;
    
    if(this.isRevisedSanctionUrl){
      this.reviseDashboard = true;
    }
    if(this.isCompletinSanctionUrl){
      this.completionDashboard = true;
    }
    console.log("queryParams", queryParams)
    console.log("url", this.getUrl.path.includes("Plinth-Details"))
    console.log("url", this.getUrl.path.includes("revise-Details"))
    setTimeout(() => {
      // this.getPaymentHistory();
      // this.getPayment()
    }, 1000);
    if(this.reviseDashboardRelease){
      this.linkApiCall();
    }
    

  }
  showData:boolean =false;
  linkApiCall(){
    let requestUrl = API_PATH.reviseSanction.reviseUrlApi + '/'+this.REQ_GEN_ID
    this.service.reviseApiLink(requestUrl, null).subscribe((res: any) => {
      if(res){
        this.showData = true;
        this.linkData = res.data;
        //this.requestId = res.data.buildingPlanDetailId;
      }
    });
  }
  getZoneName(data: any) {
    this.riskTypeParent = data[5]
    this.riskType.emit(this.riskTypeParent);
    this.viewDocumentModuleType = data[6]
    console.log("riskTypeParent=======", data)
    
  }

}
