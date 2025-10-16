import { Component, OnInit, ViewChild, AfterViewInit, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { DmrcFinalSubmitViewComponent } from 'src/app/components/noc-forms/dmrc-noc/dmrc-final-submit-view/dmrc-final-submit-view.component';
import { RailwayFinalSubmitViewComponent } from 'src/app/components/noc-forms/railway-noc-form/railway-final-submit-view/railway-final-submit-view.component';
import { AirportFinalViewComponent } from 'src/app/components/noc-forms/air-port-auth-noc/airport-final-view/airport-final-view.component';
import { NatAuthNocFinalViewComponent } from 'src/app/components/noc-forms/nat-auth-noc/nat-auth-noc-final-view/nat-auth-noc-final-view.component';
import { DuacFinalViewComponent } from 'src/app/components/noc-forms/duac-form/duac-final-view/duac-final-view.component';
import { HccFinalViewComponent } from '../../noc-forms/hcc-noc/hcc-final-view/hcc-final-view.component';
import { CifFinalViewComponent } from '../../noc-forms/cif-noc/cif-final-view/cif-final-view.component';
import { DfsFinalViewComponent } from '../../noc-forms/dfs-noc/dfs-final-view/dfs-final-view.component';
import { DjbFinalViewComponent } from '../../noc-forms/djb-noc/djb-final-view/djb-final-view.component';

const JSZip = require('jszip');

@Component({
  selector: 'app-nocview',
  templateUrl: './nocview.component.html',
  styles: ['.modal .modal-body { background-color: #e3f1fb !important; } .w-60{width: 205px} .w-65{width: 100px}']

})
export class NocviewComponent implements OnInit, AfterViewInit {
  @ViewChild(DmrcFinalSubmitViewComponent) DmrcFinalSubmitViewComponent!: DmrcFinalSubmitViewComponent;
  @ViewChild(RailwayFinalSubmitViewComponent) RailwayFinalSubmitViewComponent!: RailwayFinalSubmitViewComponent;
  @ViewChild(AirportFinalViewComponent) AirportFinalViewComponent!: AirportFinalViewComponent;
  @ViewChild(NatAuthNocFinalViewComponent) NatAuthNocFinalViewComponent!: NatAuthNocFinalViewComponent;
  @ViewChild(DuacFinalViewComponent) DuacFinalViewComponent!: DuacFinalViewComponent;
  @Output() getNocView: EventEmitter<any> = new EventEmitter();
  @ViewChild(HccFinalViewComponent) HccFinalViewComponent!: HccFinalViewComponent;
  @ViewChild(CifFinalViewComponent) CifFinalViewComponent!: CifFinalViewComponent;
  @ViewChild(DfsFinalViewComponent) DfsFinalViewComponent!: DfsFinalViewComponent;
  @ViewChild(DjbFinalViewComponent) DjbFinalViewComponent!: DjbFinalViewComponent;
  REQ_GEN_ID: any;
  REQ_ID: any;
  USER = JSON.parse(localStorage.getItem('userData') || "{}");
  apiResponse: any;
  duacNocApproveRejectFile: any;
  aaiNocApproveRejectFile: any;
  asiNocApproveRejectFile!: any;
  asiNocPendingToken!: any;
  dmrcNocApproveRejectFile: any;
  railwayNocApproveRejectFile: any;
  STATUS: any;
  isPlinthOldGenId: any;
  isPlinthStatus: boolean = false;
  hccNocApproveRejectFile: any;
  buildingTypeId:any;
  buildingSubType:any;
  dfsNocApproveRejectFile!:any;
  djbNocApproveRejectFile!:any;
  apiConstant = API_PATH;
  cifNocApproveRejectFile!:any;
  constructor(private service: McdService,
    private router: Router,
    private activatedRoute: ActivatedRoute,) { }

  ngOnInit() {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    //this.REQ_GEN_ID = "302030";
    this.REQ_ID = queryParams.params.reqID;
    this.service.getDataService(this.apiConstant.showSaralForm1Gen, '?genId=' + this.REQ_GEN_ID).subscribe((res:any) => {
      this.buildingTypeId = res.data.planDetails.buildingType;
      this.buildingSubType = res.data.planDetails.buildingSubTypeId;
    })
    let request = {
      "buildingPlanReqDetailGenId": `${this.REQ_GEN_ID}`
    }

    this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      // this.STATUS = res.statusDesc.indexOf("Plinth");
      this.STATUS = res.statusDesc;
      this.isPlinthStatus = this.STATUS.includes("Plinth");
      let status = res.statusDesc
      // (status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied") || status.endsWith("Uploaded")
      if (this.isPlinthStatus) {
        this.getOldGenID(this.REQ_GEN_ID)
      } else {
        // alert("tat")
        console.log("this is plint", this.isPlinthStatus)
        // this.getOldGenID(this.REQ_GEN_ID)
      }
      console.log("getStatus", this.STATUS)
      console.log("hello TEam", this.isPlinthStatus)
    });
    setTimeout(() => {
      this.getDepartmentData(`${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`)
    }, 1000);
    // this.getDepartmentData(this.REQ_GEN_ID);

  }
  getOldGenID(reqGenID: any) {
    let request = `?buildingPlanReqDetailGenId=${reqGenID}`
    try {
      this.service.getServe(API_PATH.Plinth.plinthDeviationOldGenID + request).subscribe(
        (res: any) => {
          this.isPlinthOldGenId = res?.data[0].parentBuildingPlanReqDetailGenId
          console.log("getOldGenID0099", this.isPlinthOldGenId)
          console.log("getOldGenID0099", this.isPlinthOldGenId)
        }
      );
    } catch (error) {
      this.isPlinthOldGenId = this.REQ_GEN_ID
      console.log("getOldGenID0099", this.isPlinthOldGenId)
    }
  }
  ngAfterViewInit() {
    setTimeout(() => {
      // console.log(this.apiResponse);
      if (this.apiResponse) {
        if (this.apiResponse.dmrc === "Y") {
          this.DmrcFinalSubmitViewComponent.hideBackBtn = false;
        }
        if (this.apiResponse.railway === "Y") {
          this.RailwayFinalSubmitViewComponent.hideBackBtn = false;
        }
        if (this.apiResponse.aai === "Y") {
          this.AirportFinalViewComponent.hideBackBtn = false;
        }
        if (this.apiResponse.asi === "Y") {
          this.NatAuthNocFinalViewComponent.hideBackBtn = false;
        }
        if (this.apiResponse.duac === "Y") {
          this.DuacFinalViewComponent.hideBackBtn = false;
        }
        if (this.apiResponse.hcc === "Y") {
          this.HccFinalViewComponent.hideBackBtn = false;
        }
        if (this.apiResponse.cif === "Y") {
          this.CifFinalViewComponent.hideBackBtn = false;
        }
        if (this.apiResponse.djb === "Y") {
          this.DjbFinalViewComponent.hideBackBtn = false;
        }
        if (this.apiResponse.dfs === "Y") {
          this.DfsFinalViewComponent.hideBackBtn = false;
        }
      }


    }, 2000);
    
  }

  getDepartmentData(REQ_GEN_ID: any) {
    console.log("getDepartmentData", REQ_GEN_ID)
    //console.log(API_PATH.Noc.commonNOCApprovedReject);
    // console.log("this.REQ_GEN_ID", this.REQ_GEN_ID);
    // console.log("API_PATH.getNocStatus, this.REQ_GEN_ID", API_PATH.getNocStatus, this.REQ_GEN_ID);
    this.service.getDService(API_PATH.getNocStatus, `${REQ_GEN_ID}`).subscribe((res: any) => {
      console.log('res, getDepartmentData====================', res);
      if (res) {
        this.apiResponse = res;
        this.getNocView.emit(
          [
            this.apiResponse
          ]
        );
        if (this.apiResponse.dmrc == "Y") {
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "DMRC"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("dmrcNocApproveRejectFile----", res?.data);
            this.dmrcNocApproveRejectFile = res?.data;
          });
        }
        if (this.apiResponse.railway == "Y") {
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "Railway"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("Railway-NocApproveRejectFile", res);
            this.railwayNocApproveRejectFile = res?.data;
          });
        }


        if (this.apiResponse.duac == "Y") {
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "DUAC"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("DUAC-NocApproveRejectFile", res.data);
            this.duacNocApproveRejectFile = res?.data;

          });
        }
        console.log(this.duacNocApproveRejectFile);
        if (this.apiResponse.aai == "Y") {
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "AAI"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("AAI-NocApproveRejectFile", res.data);
            this.aaiNocApproveRejectFile = res?.data;
          });
        }


        if (this.apiResponse.asi == "Y") {
          // API calling to fix the status issue on 12 July By Aniket
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "ASI"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("ASI-NocApproveRejectFile", res.data);
            this.asiNocApproveRejectFile = res?.data;
            // console.log(this.asiNocApproveRejectFile.obpAssignedNocDept.statusOfNoc);
            if ((this.asiNocApproveRejectFile.obpAssignedNocDept && this.asiNocApproveRejectFile.obpAssignedNocDept?.statusOfNoc) === 'P') {
              let url = "nmaTokenResponseFetch?buildingPlanReqDetailGenId=";
              this.service.ASINocSubmitApproveReject(url, REQ_GEN_ID)
                .subscribe(
                  (res: any) => {
                    console.log("ASI-Token", res);
                    this.asiNocPendingToken = res?.data;
                  })
            }
          });
        }

        if (this.apiResponse.hcc == "Y") {
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "HCC"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("hcc-NocApproveRejectFile", res.data);
            this.hccNocApproveRejectFile = res?.data;
          });
        }

        if (this.apiResponse.cif == "Y") {
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "CIF"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("AAI-NocApproveRejectFile", res.data);
            this.cifNocApproveRejectFile = res?.data;
          });
        }

        if (this.apiResponse.dfs == "Y") {
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "DFS"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("DFS-NocApproveRejectFile", res.data);
            this.dfsNocApproveRejectFile = res?.data;
          });
        }

        if (this.apiResponse.djb == "Y") {
          const requestData = {
            "buildingPlanReqDetailGenId": REQ_GEN_ID,
            "departName": "DJB"
          }
          this.service.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
            console.log("djb-NocApproveRejectFile", res.data);
            this.djbNocApproveRejectFile = res?.data;
          });
        }

      }





    }, error => {
      console.log("errorerrorerrorerror", error);

    })
  }


  downloadFile(fileName: string, base64: string, contentType: string) {
    console.log(fileName);
    const linkButton: any = document.createElement('a');
    // console.log('contenttype', contentType);

    linkButton.href = `data:application/${contentType};base64,` + base64;
    // console.log(linkButton);
    linkButton.download = fileName;
    document.body.appendChild(linkButton);
    linkButton.click();
    document.body.removeChild(linkButton);
  }


  async downloadZipFile(arrayList: any) {
    const zip = new JSZip();
    const fileCounts = new Map(); // To keep track of filenames

    for (const doc of arrayList.docDetailsList) {
      const pdfData = atob(doc.docByteStream);
      let pdfFileName = doc.docFileName;

      // Handle case when docFileName is empty
      if (!pdfFileName) {
        pdfFileName = "Untitled.pdf";
      }

      // Handle duplicate filenames
      if (fileCounts.has(pdfFileName)) {
        const count = fileCounts.get(pdfFileName);
        pdfFileName = `${pdfFileName.replace(/\.pdf$/i, "")}(${count}).pdf`;
        fileCounts.set(doc.docFileName, count + 1);
      } else {
        fileCounts.set(pdfFileName, 1);
      }

      // Add each PDF to the ZIP archive
      zip.file(pdfFileName, pdfData, { binary: true });
    }

    // Generate the ZIP blob
    const zipBlob = await zip.generateAsync({ type: 'blob' });

    // Create a download link and trigger download
    const link = document.createElement('a');
    link.href = URL.createObjectURL(zipBlob);
    link.download = 'Duac_Letter.zip';
    link.click();
  }




}
