import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { CafTwoSubmitComponent } from '../caf-two-submit/caf-two-submit.component';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-caf-two-view',
  templateUrl: './caf-two-view.component.html',
  styleUrls: ['./caf-two-view.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class CafTwoViewComponent {
  @ViewChild(CafTwoSubmitComponent) cafTwoSubmitCom: any;
  @Output() getCafTwoData: EventEmitter<any> = new EventEmitter();
  getArcData: any;
  apiConstant = API_PATH;
  URLData: any;
  saralTwoView: any;
  activeUser: any;
  architectLicenceNumberData: object | any;
  STATUS: any;
  statusString: any;
  isPlinthStatus: any;
  getUrl: any;
  reviseDashboardRelease!: boolean;
  isRevisedSanctionUrl!: boolean;
  renderTwo = false;
  nocHistory: any;
  userDetails: any;
  moduleType: any;
  spinerLoader: boolean = true;
  REQ_GEN_ID = "";
  linkData = [];
  REQ_ID: any;
  nocHistoryExtend: boolean = false;
  AdditionNoc: boolean = false;

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private service: McdService) { }

  ngOnInit(): void {
    console.warn("in caf 2 shared component");
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.URLData = {
      requestgenID: queryParams.params.reqGenID
    };
    this.moduleType = queryParams.params.modID;
    console.warn("in caf 2 shared component",this.moduleType);
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqId;
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    console.log("this.URLData", this.URLData);
    this.getUrl = this.activatedRoute.snapshot.routeConfig;
    const requests = {
      "buildingPlanReqDetailGenId": this.URLData.requestgenID
    };
    this.reviseDashboardRelease = this.getUrl.path.includes("reviseApiLink/release");
    this.isRevisedSanctionUrl = this.getUrl.path.includes("revise-Details/");
    if(this.moduleType === '13'){
      this.AdditionNoc = true;
    }
    if (queryParams.params.modID == 10) {
      this.getAllRejectionReapplyCAFDetails();
      this.getRejectionReapplyHistory();
    } else {
      this.service.postService(API_PATH.getStatus, requests).subscribe((res: any) => {
        this.STATUS = res.statusId;
        console.log("this.STATUSthis.STATUS", this.STATUS);
        this.statusString = res.statusDesc;
        this.isPlinthStatus = this.statusString.includes("Plinth");
        if (this.isPlinthStatus == true) {
          this.getViewAllDataSaralTwoPlinth();
        } else {
          this.getViewAllDataSaralTwo();
        }
        console.log("this.URLData.requestgenID", this.URLData.requestgenID);
      });
      this.linkApiCall();
    }
  }

  ngAfterViewInit() {
    // this.getArcData = this.cafTwoSubmitCom;
    // console.log("---------------------------------------", this.cafTwoSubmitCom.getArchitechtureData);
  }

  getAllRejectionReapplyCAFDetails() {
    let requestData: any = this.REQ_GEN_ID;
    this.service.getRejectionReapplyCAFData(this.apiConstant.rejectionReapply.getAllRejectionReapplyData, requestData).subscribe((res: any) => {
      console.log("getViewAllRejectionReapplyData", res);
      if (res && res?.data) {
        this.spinerLoader = false;
        this.saralTwoView = res?.data;
      }
    });
  }

  getViewAllDataSaralTwo() {
    let requestData: any = this.URLData.requestgenID;
    this.service.getDService(this.apiConstant.showSaralForm2, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        console.log("getViewAllDataSaralTwo", res);
        this.spinerLoader = false;
        this.saralTwoView = res.data;
        this.getCafTwoData.emit([this.saralTwoView]);
        this.renderTwo = true;
        console.log("success", this.saralTwoView);
        this.activeUser = this.saralTwoView.geoCordinate.createdBy?.toLowerCase();
        console.log("this.activeUser", this.activeUser);
        this.getArchitechtureData(this.activeUser);
        this.getNocHistoty(this.saralTwoView.createdBy, this.saralTwoView.buildingPlanReqDetailGenId);
      }
    });
  }

  getViewAllDataSaralTwoPlinth() {
    let requestData: any = this.URLData.requestgenID;
    this.service.getServe(this.apiConstant.Plinth.plinthInspectionViewTwo + requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        console.log("getViewAllDataSaralTwo", res);
        this.spinerLoader = false;
        this.saralTwoView = res.data;
        this.getCafTwoData.emit([this.saralTwoView]);
        this.renderTwo = true;
        console.log("success", this.saralTwoView);
        this.activeUser = this.saralTwoView.geoCordinate.createdBy?.toLowerCase();
        console.log("this.activeUser", this.activeUser);
        this.getArchitechtureData(this.activeUser);
        this.getNocHistoty(this.saralTwoView.createdBy, this.saralTwoView.buildingPlanReqDetailGenId);
      }
    });
  }

  getArchitechtureData(user: any) {
    let activeUser = this.saralTwoView.createdBy.toLowerCase();
    console.log("saralTwoView.createdBy", activeUser);
    let requestData: any = '?licenceNo=' + activeUser;
    console.log("getActiveUSer", this.activeUser);
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        this.architectLicenceNumberData = res.data;
        console.log("++++++++++++++++++++", res);
      }
    });
  }

  downloadFile(fileName: string, base64: string, contentType: string) {
    const a: any = document.createElement('a');
    a.href = `data:application/${contentType};base64,` + base64;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  getNocHistoty(create: any, id: any) {
    let user = create.toLowerCase();
    const request = {
      "buildingPlanReqDetailGenId": id,
      "loginId": user,
      "moduleTypeId": this.moduleType ? this.moduleType : "4"
    };
    this.service.postService(API_PATH.nocDepartmentHistory, request).subscribe((res) => {
      console.warn("nocDepartmentHistory  ==================>", res);
      this.nocHistory = res;
    });
  }

  nocHistoryExtendable() {
    this.nocHistoryExtend = !this.nocHistoryExtend;
  }

  downloadFileDocUUIDPdf(name: string, uuid: string, contentType: string) {
    const request = {
      "docContentType": "",
      "docName": "",
      "docByteStream": "",
      "docFileName": "",
      "docUUID": uuid,
      "docId": null
    };
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");
      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream;
      a.download = `${name}.${contentType}`;
      a.click();
    });
  }

  linkApiCall() {
    console.log("this.moduleType", this.moduleType);
    let requestUrl = API_PATH.reviseSanction.reviseUrlApi + '/' + this.REQ_GEN_ID;
    console.log("requestUrl", API_PATH.reviseSanction.reviseUrlApi + '/' + this.REQ_GEN_ID);
    this.service.reviseApiLink(requestUrl, null).subscribe((res: any) => {
      if (res) {
        if (this.moduleType == "2") {
          res.data = res.data.sort((a: any, b: any) => a.requestVersionId - b.requestVersionId).slice(0, 3);
        } else {
          res.data = res.data.sort((a: any, b: any) => b.requestVersionId - a.requestVersionId);
        }
        console.log("reviseSanction", res.data);
        this.linkData = res.data;
      }
    });
  }

  openSanction(data: any): void {
    const queryParams = {
      reqGenID: data.buildingPlanDetailGenId,
      reqId: data.buildingPlanDetailId
    };
    var url = "";
    if (this.getUrl.path.includes("pageOne")) {
      url = `main/department/pageOne?reqGenID=${queryParams.reqGenID}&reqId=${queryParams.reqId}`;
    } else {
      url = `main/dashboard/revise-dashboard/formView?reqGenID=${queryParams.reqGenID}&reqId=${queryParams.reqId}`;
    }
    window.open(url, '_blank');
  }

  openCompletionHistory(data: any): void {
    const queryParams = {
      reqGenID: data.buildingPlanDetailGenId,
      reqId: data.buildingPlanDetailId
    };
    var url = "";
    if (this.getUrl.path.includes("pageOne")) {
      url = `main/department/pageOne?reqGenID=${queryParams.reqGenID}&reqId=${queryParams.reqId}`;
    } else {
      url = `main/dashboard/completion-certificates/formView?reqGenID=${queryParams.reqGenID}&reqId=${queryParams.reqId}`;
    }
    window.open(url, '_blank');
  }

  openSaralReviseHistory(data: any): void {
    console.log("openSaralReviseHistory", data);
    const queryParams = {
      reqGenID: data.buildingPlanDetailGenId,
      reqId: data.buildingPlanDetailId,
      modID: data.moduleType
    };
    console.log("queryParams", queryParams);
    var url = "";
    url = `main/dashboard/Saral-Revise/release?reqGenID=${queryParams.reqGenID}&reqId=${queryParams.reqId}&modID=${queryParams.modID}`;
    window.open(url, '_blank');
  }

  getRejectionReapplyHistory() {
    console.log("this.moduleType", this.moduleType);
    let requestUrl = API_PATH.rejectionReapply.getRejectionHistoryData + '?requestID=' + this.REQ_ID;
    console.log("requestUrl", requestUrl);
    this.service.getRejectionHistory(requestUrl, null).subscribe((res: any) => {
      if (res) {
        res.data = res.data.sort((a: any, b: any) => b.requestVersionId - a.requestVersionId);
        console.log("rejectionHistory", res.data);
        this.linkData = res.data;
        localStorage.setItem('ReApplyVersion', JSON.stringify(this.linkData.length));
      }
    });
  }

  //<!-- Aman -- Start -->
  viewDocument(ev: any, uuid: string, docContentType: string): void {
    console.warn("uuid", uuid, "docContentType", docContentType);
    ev.preventDefault();

    let contentType: string = '';
    const extension = docContentType.split('.').pop()?.toLowerCase();

    switch (extension) {
      case 'pdf':
        contentType = 'application/pdf';
        break;
      case 'jpeg':
      case 'jpg':
        contentType = 'image/jpeg';
        break;
      default:
        contentType = 'application/octet-stream';
        break;
    }

    const request = {
      "docContentType": contentType,
      "docName": docContentType,
      "docByteStream": "",
      "docFileName": docContentType,
      "docUUID": uuid,
      "docId": null
    };

    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API response: ", res);
      const byteStream = res?.data?.docByteStream;

      if (byteStream) {
        let fileBlob = new Blob();
        if (contentType === "application/pdf") {
          fileBlob = new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'application/pdf' });
        } else if (contentType === "image/jpeg") {
          fileBlob = new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'image/jpeg' });
        }

        const fileUrl = URL.createObjectURL(fileBlob);
        window.open(fileUrl, '_blank');
      } else {
        console.error("No file data received or the file could not be found.");
      }
    }, (err) => {
      console.error("Error fetching the document: ", err);
    });
  }
  //<!-- Aman -- End -->
}