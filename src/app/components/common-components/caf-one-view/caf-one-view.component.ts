import { Component, Output, EventEmitter } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
//import { ReversePipe } from 'src/app/services/reverse.pipe';
@Component({
  selector: 'app-caf-one-view',
  templateUrl: './caf-one-view.component.html',
  styleUrls: ['./caf-one-view.component.scss', '../../../shared-styles/saral-form-one.scss'],
})
export class CafOneViewComponent {
  @Output() newBookEvent = new EventEmitter<string>();
  planReleaseFun: boolean = false;
  @Output() getZoneName: EventEmitter<any> = new EventEmitter();
  spinerLoader: boolean = true;
  isPlinthOldGenId: any;
  isPlinthStatus: boolean = false;
  isEnable: boolean | undefined;
  constructor(
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private service: McdService,
    private router: Router
  ) {
    this.currentURL = this.router.url;
  }
  apiConstant = API_PATH;
  saralOneView: any;

  STATUS: any;
  STATUSString: any;
  checkStatus: any;
  REQ_GEN_ID: any;
  REQ_ID: any;
  URLData: any;
  currentURL: any;
  // defaultValue: any;
  selectedIndex: number = 0;
  maxNumberOfTabs: number = 6;
  showDynamicData: boolean = false;
  showDynamicID: boolean = true;
  isCornerPlot: boolean = false;
  isAreaUnderRoadWidening: boolean = false;
  IS_SARAL = false;
  dashboardUser!: boolean;
  isDwgUploatButton: boolean = true;
  USER = JSON.parse(localStorage.getItem('userData') || '{}');
  // revisedLetters:any
  // error page
  urlData: string = '';
  searchUrlData: string = '';
  validationErrorPage: boolean = false;
  attechmentDocuments!: FormGroup;
  // module name
  moduleName: string = '';

  fileName: any;
  docByteStream: any;
  getModuleTypeId: any;

  storeLetter: any = '';
  SHOW_DIGITAL_LETTER = false;

  storeLetterPlinth: any = '';
  SHOW_DIGITAL_LETTER_PLINTH = false;
  SHOW_DIGITAL_LETTER_PLINTH_DS = false;

  revisedLetters: any = []
  assignedTo: any;

  modId: any;
  ngOnInit() {
    this.isEnable = true;
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqID;
    console.log('in shared caf 1 view');
    if (this.currentURL.includes("saralBuildingPlan") || this.currentURL.includes("Saral-Revise")) {
      this.IS_SARAL = true
    }

    let productid = this.activatedRoute.snapshot.params['id'];
    if (productid) {
      this.URLData = this.activatedRoute.snapshot.queryParams.reqId;
      console.log('productidproductidproductid', this.activatedRoute.snapshot.queryParams.reqId);
    } else {
      const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
      this.URLData = this.activatedRoute.snapshot.queryParams.reqId;
      console.log('queryParamsqueryParamsqueryParams', queryParams);
    }
    // this.getViewAllDataSaralOne();


    // error page
    this.attechmentDocumentForm()
    this.errorPageValidationFun()

    this.getRevisedLetters()
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      this.STATUS = res?.statusId;
      this.STATUSString = res?.statusDesc;
      this.isPlinthStatus = this.STATUSString.includes("Plinth")
      console.log("test status", this.STATUS)
      console.log("this.STATUSthis.STATUS", this.STATUS);
      if (queryParams.params.modID == "10") {
        this.getAllRejectionReapplyCAFDetails();

        // this.getViewAllDataSaralOnePlanRelese()
       
      }
      else if (this.isPlinthStatus) {
        this.getOldGenID(this.REQ_GEN_ID)
      }
      if ([8, 16, 28, 32, 80, 104, 102, 103].includes(this.STATUS)) {
        this.getDigitalLetter(`${this.REQ_GEN_ID}`)
      }
      // if ([8, 16, 28, 32, 80, 104, 102, 103, 433].includes(this.STATUS)) {
      //   this.getDigitalLetter(`${this.REQ_GEN_ID}`)
      // }
      if (this.STATUS == 16 || this.STATUS == 8) {
        this.getViewAllDataSaralOnePlanRelese()
      }
      else if (this.STATUS < 26) {
        this.ViewAllDataSaralOne()
      } else if (this.STATUSString.includes("Plinth") == true) {
        this.isPlinthStatus = true
        console.log("plinth data 123")
        if (this.modId == '12') {
          this.getViewAllDataSaralOnePlinth(12)
        } else if (this.modId == '8') {
          this.getViewAllDataSaralOnePlinth(8)

        }
        else {

          this.getViewAllDataSaralOnePlinth(2)
        }

      }
      else {
        this.getViewAllDataSaralOnePlanRelese()
      }
      if (this.USER.role.includes('22-11')
        || this.USER.role.includes('22-12')
        || this.USER.role.includes('22-2'))

        if (this.USER.role.includes('22-11') || this.USER.role.includes('22-12') || this.USER.role.includes('22-2')) {
          this.dashboardUser = true;
        }
      console.log("testing for status code", this.STATUSString)
    });
    // alert()
    // this.getLetterStatus()
    this.downloadLetter()

  }
  getOldGenID(reqGenID: any) {
    let request = `?buildingPlanReqDetailGenId=${reqGenID}`
    try {
      this.service.getServe(API_PATH.Plinth.plinthDeviationOldGenID + request).subscribe(
        (res: any) => {
          this.isPlinthOldGenId = res?.data[0].parentBuildingPlanReqDetailGenId
          console.log("getOldGenID0099", this.isPlinthOldGenId)
          if ([433, 80].includes(this.STATUS)) {
            this.getDigitalLetterPlinth(reqGenID)
          }
          this.getDigitalLetter(`${this.isPlinthOldGenId}`)
        }
      );
    } catch (error) {
      this.isPlinthOldGenId = this.REQ_GEN_ID
    }

  }
  attechmentDocumentForm() {
    this.attechmentDocuments = this.fb.group({
      buildindPlanGenId: '',
      buildingPlanReqId: "",
      moduleId: "",
      status: "test",
      docName: "buildingPlan",
      docContentType: [''],
      docFileName: [''],
      docByteStream: [''],
      docUUID: ['']
    });
  }
  getDigitalLetter(genID: any) {
    this.service.getServe(API_PATH.downloadLetter + genID).subscribe((res: any) => {
      this.fileName = res?.docName;
      this.docByteStream = res?.docByteStream;
      this.storeLetter = res
      this.SHOW_DIGITAL_LETTER = true;
      console.log("storeLetter", this.storeLetter)
    })
    console.log("download", API_PATH.downloadLetter + this.REQ_GEN_ID)
  }
  getDigitalLetterPlinth(genID: any) {
    this.service.getServe(API_PATH.downloadLetter + genID).subscribe((res: any) => {
      this.fileName = res?.docName;
      this.docByteStream = res?.docByteStream;
      this.storeLetterPlinth = res
      this.SHOW_DIGITAL_LETTER_PLINTH = true;
      this.SHOW_DIGITAL_LETTER_PLINTH_DS = true;

      console.log("storeLetter", this.storeLetter)
    })
    console.log("download", API_PATH.downloadLetter + this.REQ_GEN_ID)
  }
  isShowScalePDF: any
  getRevisedLetters() {
    this.service.postService(API_PATH.downloadRevisedLetters + this.REQ_GEN_ID, {}).subscribe((res: any) => {
      console.log("stgetRevisedLettersgetRevisedLetters", res?.data)
      if(res?.data){
      this.revisedLetters = res?.data;
      console.log("revisedLetters", this.revisedLetters);
      this.isShowScalePDF = this.hasReleasedText(this.revisedLetters);
      this.revisedLetters = this.revisedLetters?.filter((letter: any) => letter.docUuid !== null);
      }
    })
  }
  hasReleasedText(data: any[]) {
    return data?.some(item => item?.status?.includes("Released") || item?.docFileName?.includes("Released") || item?.docFileName?.includes("Saction Letter"));
  }
  nextStep() {
    if (this.selectedIndex != this.maxNumberOfTabs) {
      this.selectedIndex = this.selectedIndex + 1;
    }
    console.log(this.selectedIndex);
  }

  previousStep() {
    if (this.selectedIndex != 0) {
      this.selectedIndex = this.selectedIndex - 1;
    }
  }

  goToDashboard() {
    this.showDynamicID = false;
  }
  byLowErrorReport: any;
  byLowErrorReportFile: any;
  scaleReport: any;
  scaleReportFile: any;
  reportReportFile: any;
  getAPIStatus: string = ''
  getViewAllDataSaralOne() {
    let requestData: any = '?genId=' + `${this.REQ_GEN_ID}`;
    // http://172.18.1.175:9011/obps/getAllReqDetails
    // this.apiConstant.showSaralForm1Gen
    this.service
      .getDataService(this.apiConstant.showSaralForm1Gen, requestData)
      .subscribe((res: any) => {
        console.log("Response", res?.data);
        console.log("normal", res?.data.status);
        console.log("normal filter", res?.data.status.endsWith("Released"))
        if (res?.data.status.endsWith("Released") || res?.data.status.endsWith("Initiated") || res?.data.status.endsWith("Under Process") || res?.data.status.endsWith("Digital Signature")) {
          // console.log
          this.getViewAllDataSaralOnePlanRelese()
        } else {
          this.ViewAllDataSaralOne()
        }
        console.log("reportReportFile", this.reportReportFile)
        this.getLetterStatus(res)
      });
    console.log("-------------------------------------------------")
    console.log("test", this.saralOneView)
  }
  ViewAllDataSaralOne() {
    // http://172.18.1.175:9011/obps/getAllReqDetails
    // this.apiConstant.showSaralForm1Gen
    // genId=303349
    let requestData: any = '?genId=' + `${this.REQ_GEN_ID}`;
    //  console.log("requestData", requestData);
    this.service
      .getDataService(this.apiConstant.showSaralForm1Gen, requestData)
      .subscribe((res: any) => {
        console.log(res?.data);
        if (res?.data) {
          console.log("saralOneViewData", res)
          console.log("normal----------------------", res?.data.status)
          // console.log("normal filter---",res?.data.status.endsWith("Released"))

          this.saralOneView = res?.data;
          this.spinerLoader = false;
          this.showDynamicData = true;
          console.log("SHOW_DIGITAL_LETTER", this.SHOW_DIGITAL_LETTER);

          this.getZoneName.emit(
            [
              this.saralOneView.propertyDetails.zoneName,
              this.saralOneView.areaDetails.plotArea,
              this.saralOneView.planDetails.buildingSubTypeName,
              this.SHOW_DIGITAL_LETTER,
              this.saralOneView.propertyDetails.fallsOnNotifiedRoad,
              this.saralOneView.riskType,
              this.saralOneView.obpModuleType
            ]
          );
          this.attechmentDocuments.patchValue({ buildindPlanGenId: res?.data.buildingPlanReqDetailGenId });
          this.attechmentDocuments.patchValue({ buildingPlanReqId: res?.data.buildingPlanReqDetailId });
          this.attechmentDocuments.patchValue({ moduleId: res?.data.obpModuleType });
          this.attechmentDocuments.patchValue({ status: res?.data.status });

          if (this.saralOneView.obpModuleType === "1") {
            this.moduleName = "Saral Sanction"
          } else if (this.saralOneView.obpModuleType == "2") {
            this.moduleName = "Saral Revise-" + (this.saralOneView?.obpRequestVersionHistory[0]['requestVersionId']) + " Sanction"
          }
          else if (this.saralOneView.obpModuleType === "3") {
            this.moduleName = "Upto 500- Sanction"
          } else if (this.saralOneView.obpModuleType === "4") {
            this.moduleName = "Fresh Sanction"
          } else if (this.saralOneView.obpModuleType === "8") {
            this.moduleName = "Revised Sanction"
          } else if (this.saralOneView.obpModuleType === "9") {
            this.moduleName = "Completion Certificate"
          } else if (this.saralOneView.obpModuleType === "10") {
            this.moduleName = "Rejection Reapply"
          
          }else {
            this.moduleName = " "
          }
          this.getDeptActivity();
          this.byLowErrorReport = res?.data.drawingDetails.reportFile;
          if (this.byLowErrorReport != null) {
            let byLowErrorArr = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_ByeLawReport") > -1) {
                return item;
              }
            })
            let scaleArr = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_Scale") > -1) {
                return item;
              }
            })
            let reportFile = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_ValidationReport") > -1) {
                return item;
              }
            })
            this.byLowErrorReportFile = byLowErrorArr
            this.scaleReportFile = scaleArr
            this.reportReportFile = reportFile
          }
          // alert()
          console.log("reportReportFile", this.reportReportFile)
          this.getLetterStatus(res)
        }
      });

    console.log("-------------------------------------------------")
    console.log("test", this.saralOneView)
  }
  getViewAllDataSaralOnePlanRelese() {
    // alert()
    let requestData: any = '?genID=' + `${this.REQ_GEN_ID}`;
    this.service
      .getDataService(this.apiConstant.showSaralForm1PlanReleseGen, requestData)
      .subscribe((res: any) => {
        console.log("getPlanReleseDetails==", res)
        console.log("normal", res?.data.status)
        if (res && res?.data) {
          // console.log("normal filter---",res?.data.status.endsWith("Released"))

          this.saralOneView = res?.data;
          this.spinerLoader = false;
          this.showDynamicData = true;
          this.getZoneName.emit(
            [
              this.saralOneView.propertyDetails.zoneName,
              this.saralOneView.propertyDetails.fallsOnNotifiedRoad,
              this.saralOneView.areaDetails.plotArea,
              this.saralOneView.planDetails.buildingSubTypeName,
              this.SHOW_DIGITAL_LETTER,
              this.saralOneView.riskType,
              this.saralOneView.obpModuleType
            ]
          );
          this.getModuleTypeId =
            this.attechmentDocuments.patchValue({ buildindPlanGenId: res?.data.buildingPlanReqDetailGenId });
          this.attechmentDocuments.patchValue({ buildingPlanReqId: res?.data.buildingPlanReqDetailId });
          this.attechmentDocuments.patchValue({ moduleId: res?.data.obpModuleType });
          this.attechmentDocuments.patchValue({ status: res?.data.status });

          if (this.saralOneView.obpModuleType === "1") {
            this.moduleName = "Saral Sanction"
          }
          else if (this.saralOneView.obpModuleType === "2") {
            // console.log("this.saralOneView.moduleName",this.saralOneView.moduleName)
            this.moduleName = this.saralOneView.moduleName || "SARAL Revise Sanction";
          } else if (this.saralOneView.obpModuleType === "3") {
            this.moduleName = "Upto 500- Sanction"
          } else if (this.saralOneView.obpModuleType === "4") {
            this.moduleName = "Fresh Sanction"
          } else if (this.saralOneView.obpModuleType === "8") {
            this.moduleName = "Revised Sanction"
          } else if (this.saralOneView.obpModuleType === "9") {
            this.moduleName = "Completion Certificate"
          } else if (this.saralOneView.obpModuleType === "10") {
            this.moduleName = "Rejection Reapply"
          } else {
            this.moduleName = " "
          }
          this.getDeptActivity();
          this.byLowErrorReport = res?.data.drawingDetails.reportFile;
          if (this.byLowErrorReport != null) {
            let byLowErrorArr = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_ByeLawReport") > -1) {
                return item;
              }
            })
            let scaleArr = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_Scale") > -1) {
                return item;
              }
            })
            let reportFile = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_ValidationReport") > -1) {
                return item;
              }
            })
            this.byLowErrorReportFile = byLowErrorArr
            this.scaleReportFile = scaleArr
            this.reportReportFile = reportFile
          }
          // alert()
          console.log("scaleReportFile", this.reportReportFile)
          this.getLetterStatus(res)
        }
      });


    console.log("-------------------------------------------------")
    console.log("testsaralOneView", this.saralOneView)
  }
  getViewAllDataSaralOnePlinth(modIDs: any) {
    console.log("getViewAllDataSaralOnePlinth", modIDs);


    let requestData: any = `${this.REQ_GEN_ID}`;
    this.service
      .getDataService((modIDs == 12 || modIDs == 8) ? this.apiConstant.revisePlinth.plinthInspectionView : this.apiConstant.Plinth.plinthInspectionView, requestData)
      .subscribe((res: any) => {
        console.log("getPlanReleseDetails==", res)
        console.log("normal", res?.data.status)
        if (res && res?.data) {
          // console.log("normal filter---",res?.data.status.endsWith("Released"))

          this.saralOneView = res?.data;
          this.spinerLoader = false;
          this.showDynamicData = true;
          this.getZoneName.emit(
            [
              this.saralOneView.propertyDetails.zoneName,
              this.saralOneView.propertyDetails.fallsOnNotifiedRoad,
              this.saralOneView.areaDetails.plotArea,
              this.saralOneView.planDetails.buildingSubTypeName,
              this.SHOW_DIGITAL_LETTER,
              this.saralOneView.riskType,
              this.saralOneView.obpModuleType
            ]
          );
          this.getModuleTypeId =
            this.attechmentDocuments.patchValue({ buildindPlanGenId: res?.data.buildingPlanReqDetailGenId });
          this.attechmentDocuments.patchValue({ buildingPlanReqId: res?.data.buildingPlanReqDetailId });
          this.attechmentDocuments.patchValue({ moduleId: res?.data.obpModuleType });
          this.attechmentDocuments.patchValue({ status: res?.data.status });

          if (this.saralOneView.obpModuleType === "1") {
            this.moduleName = "Saral Sanction"
          } else if (this.saralOneView.obpModuleType === "3") {
            this.moduleName = "Upto 500- Sanction"
          } else if (this.saralOneView.obpModuleType === "4") {
            this.moduleName = "Fresh Sanction"
          } else if (this.saralOneView.obpModuleType === "8") {
            this.moduleName = "Revised Sanction"
          } else if (this.saralOneView.obpModuleType === "9") {
            this.moduleName = "Completion Certificate"
          }
          else {
            this.moduleName = " "
          }
          this.getDeptActivity();
          this.byLowErrorReport = res?.data.drawingDetails.reportFile;
          if (this.byLowErrorReport != null) {
            let byLowErrorArr = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_ByeLawReport") > -1) {
                return item;
              }
            })
            let scaleArr = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_Scale") > -1) {
                return item;
              }
            })
            let reportFile = this.byLowErrorReport.filter((item: any) => {
              if (item.docFileName.search("_ValidationReport") > -1) {
                return item;
              }
            })
            this.byLowErrorReportFile = byLowErrorArr
            this.scaleReportFile = scaleArr
            this.reportReportFile = reportFile
          }
          // alert()
          console.log("scaleReportFile", this.reportReportFile)
          this.getLetterStatus(res)
        }
      });


    console.log("-------------------------------------------------")
    console.log("testsaralOneView", this.saralOneView)
  }
  getDeptActivity() {
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    const request2 = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "loginId": user?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.saralOneView?.obpModuleType
    }

    console.log("request2Object", request2);
    this.service.postService(API_PATH.DeptActivity, request2).subscribe((res: any) => {
      console.log("A=DeptActivityApiResponse", res)
      
      if (this.isEnable && res?.submit && (this.saralOneView.obpModuleType=="9")) {
        this.isEnable = false;
        this.router.navigate(['../completionReferback'], {
          relativeTo: this.activatedRoute,
          replaceUrl: true,
          queryParams: {
            reqId: this.REQ_ID,
            reqGenID: this.REQ_GEN_ID
          }
        })
      }
      if (res && res?.assignTo) {
        this.assignedTo = res?.assignTo;
        if (this.STATUSString == 'Plinth Inspection Pending for DS') {

          this.assignedTo = 'AE';
        }
        console.log("this.STATUSString", this.STATUSString)
      }
    })
  }
  // error page
  errorPageValidationFun() {
    this.urlData = this.router.url;
    if (this.urlData.includes("error")) {
      this.validationErrorPage = true;
    }
  }

  uploadAttechedFileDwg(event: any, extensions = ['dwg']) {
    var fileData = event.target.files[0];
    // var base64 = event.target.result.split(',')[1];
    if (!this.checkFileType(event, extensions)) {
      event.target.value = '';
      this.attechmentDocuments?.patchValue({
        docName: '',
        docFileName: '',
        docContentType: '',
        docByteStream: '',
      });
      return;
    };

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      console.log(base64)
      let jsonData = {
        docName: fileData.name.split(".")[0],
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: base64,
        // buildingPlanReqDetailGenId: this.reqGenId
      }
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        console.log("responseData======", res);
        // (this.attechmentDocuments.get([fileName]) as FormArray)?.at(index).patchValue({
        //   "docFileName": res.data.docFileName,
        //   "docContentType": res.data.docContentType,
        //   "docUUID": res.data.docUUID,
        //   "docName": res.data.docName,
        // })

      });
    };

    // console.log("jsonData", jsonData);

    if (fileData.size > 15728640) {
      event.target.value = '';
      alert('Please Upload under 15 MB File');
      return;
    }


  }

  uploadFile(event: any, extensions = ['dwg', 'DWG']) {
    if (!this.checkFileType(event, extensions)) {
      event.target.value = "";
      return
    }
    var fileData = event.target.files[0]
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    var inputValue = ""
    reader.onload = (event: any) => {
      inputValue = event.target.result;

      (this.attechmentDocuments?.patchValue({
        "docFileName": fileData.name,
        "docContentType": fileData.name.split(".")[1],
        "docByteStream": inputValue.split(",")[1],
        "docName": fileData.name.split(".")[0],
      }))
      console.log("in of onload function", (this.attechmentDocuments.value));
    }



    // var fileData = event.target.files[0];
    // // var base64 = event.target.result.split(',')[1];
    // if (!this.checkFileType(event, extensions)) {
    //   event.target.value = '';
    //   this.attechmentDocuments?.patchValue({
    //       docName: '',
    //       docFileName: '',
    //       docContentType: '',
    //       docByteStream: '',
    //       docUUID: '',
    //     });
    //   return;
    // };

    // let reader = new FileReader();
    // reader.readAsDataURL(fileData);
    // // console.log(reader);
    // var inputValue = ""
    // reader.onload = (event: any) => {
    //   var base64 = event.target.result.split(',')[1];
    //   inputValue = event.target.result;
    //   console.log(base64)
    //   let jsonData = {
    //     docName: fileData.name.split(".")[0],
    //     docFileName: fileData.name,
    //     docContentType: fileData.name.split(".")[1],
    //     docByteStream: base64,
    //     // buildingPlanReqDetailGenId: this.reqGenId
    //   }
    //   this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
    //     console.log("responseData======", res);     
    //     (this.attechmentDocuments)?.patchValue({
    //       "docFileName": res.data.docFileName,
    //       "docContentType": res.data.docContentType,
    //       "docUUID": res.data.docUUID,
    //       "docName": res.data.docName,
    //     })

    //   });
    // };

    // // console.log("jsonData", jsonData);

    // if (fileData.size > 15728640) {
    //   event.target.value = '';
    //   alert('Please Upload under 15 MB File');
    //   return;
    // }

  }
  checkFileType(event: any, extensions = ['pdf', 'PDF']) {
    var fileData = event.target.files[0];
    if (!fileData) return false;
    var ext = fileData.name.split('.').slice(-1)[0];

    if (!extensions.includes(ext)) {
      alert('File type is incorrect.');
      return false;
    }
    if (fileData.size > 15728640) {
      alert('File Size must be below 15MB.');
      return false;
    }
    return true;
  }
  fileDownload() {
    // console.log("this.attechmentDocuments.value.buildingPlan.docByteStream", this.attechmentDocuments.value.docByteStream)
    var a = document.createElement('a');
    a.href = `data:application/;base64,` + this.attechmentDocuments.value.docByteStream;
    a.download = `${this.attechmentDocuments.value.docFileName}`;
    a.click();
  }
  validationErrorSubmit() {
    console.log("data send", this.attechmentDocuments.value)
    this.spinerLoader = true;

    if (this.saralOneView.obpModuleType === "8") {
      this.service
        .postService(this.apiConstant.revisedErrorFormPage, this.attechmentDocuments.value)
        .subscribe(
          (res: any) => {
            console.log('successfull--res', res?.data);
            this.router.navigate(['/main/dashboard/']);
            this.spinerLoader = true;

          },
        );
      return
    }
    if (this.saralOneView.obpModuleType === "9") {
      this.service
        .postService(this.apiConstant.completionCertificate.errorFormPage, this.attechmentDocuments.value)
        .subscribe(
          (res: any) => {
            console.log('successfull--res', res?.data);
            this.router.navigate(['/main/dashboard/']);
            this.spinerLoader = true;

          },
        );
      return
    }
    if (this.saralOneView.obpModuleType === "10") {
      this.service
        .postService(this.apiConstant.rejectionReapply.errorFormPage, this.attechmentDocuments.value)
        .subscribe(
          (res: any) => {
            console.log('successfull--res', res?.data);
            this.router.navigate(['/main/dashboard/']);
            this.spinerLoader = true;

          },
        );
      return
    }
    
    else if (this.saralOneView.obpModuleType !== "9" && this.saralOneView.obpModuleType !== "8") {
      this.service
        .postService(this.apiConstant.errorFormPage, this.attechmentDocuments.value)
        .subscribe(
          (res: any) => {
            console.log('successfull--res', res?.data);
            this.router.navigate(['/main/dashboard/']);
            this.spinerLoader = true;
          },
        );
    }
  }
  downloadFile(fileName: string, base64: string, contentType: string) {
    const a: any = document.createElement('a');
    // a.href =  `data:application/pdf;base64,`+base64;
    console.log('contenttype', contentType);

    a.href = `data:application/${contentType};base64,` + base64;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  downloadFileDocUUID(name: string, uuid: string) {
    const request = {

      "docContentType": "",
      "docName": "",
      "docByteStream": "",
      "docFileName": "",
      "docUUID": uuid,
      "docId": null

    }
    // alert("")
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");
      // a.href = "data:application/base64," + res?.data?.docByteStream
      a.href = "data:application/dwg;base64," + res?.data?.docByteStream
      a.download = name
      a.click();
    })
  }
  downloadFileDocUUIDPdf(name: string, uuid: string, contentType: string) {
    const request = {

      "docContentType": "",
      "docName": "",
      "docByteStream": "",
      "docFileName": "",
      "docUUID": uuid,
      "docId": null

    }
    // alert("")
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");

      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream
      a.download = `${name}.${contentType}`
      a.click();
    })
  }
  downloadLetter() {
    // var a = document.createElement('a');
    // a.href = `data:application/pdf;base64,` + this.docByteStream;
    // a.download = this.fileName;
    // document.body.appendChild(a);
    // a.click();
    // document.body.removeChild(a);
  }
  getLetterStatus(statusLetter: any) {
    let status = statusLetter.data.status;
    let statusSearch = status.includes("Released")
    // if(statusSearch==true){
    //   this.SHOW_DIGITAL_LETTER=true;  
    // }else{
    //   this.SHOW_DIGITAL_LETTER=false;  

    // }
    console.log("this.saralOneView.status", statusSearch)
    // let statusLetter = this.saralOneView.status
    // saralOneView.status
    // alert(statusLetter)
  }
  getDataValue(section: string, type: string): number {
    return this.saralOneView.floorWiseAreaModelCompletion.sactionArea[section][type].reduce((total: any, item: { areaFreeFAR: any; }) => total + item.areaFreeFAR, 0);
  }

  getAllRejectionReapplyCAFDetails() {
    let requestData: any = this.REQ_GEN_ID
    this.service.getRejectionReapplyCAFData(this.apiConstant.rejectionReapply.getAllRejectionReapplyData, requestData).subscribe((res: any) => {
      console.log("getViewAllRejectionReapplyData", res)

      if (res && res?.data) {
        this.spinerLoader = false;
        this.saralOneView = res?.data;
        if (this.saralOneView.obpModuleType === "10") {
          this.moduleName = "Rejection RE-APPLY";
          this.dashboardUser = true;
        }
      }
    })
  }

 //<!-- Change -- Aman -- Start -->
   viewDocument(ev: any, uuid: string , docContentType: string): void {
    console.warn("uuid",uuid , "docContentType",docContentType)
     debugger;
     // Prevent the default action
     ev.preventDefault();
   
     let contentType:string='';
     
      //<!-- Change -- Aman -- Start -->
    //  const extension = docContentType;
      // Extract the file extension from docContentType (e.g., 'File-example_PDF_500_kB.pdf' -> 'pdf')
      const extension = docContentType.split('.').pop()?.toLowerCase();
       //<!-- Change -- Aman -- End -->
   
     switch (extension) {
         case 'pdf':
             contentType = 'application/pdf';
             break;
         case 'jpeg':
         case 'jpg':
             contentType = 'image/jpeg';
             break;
         default:
             contentType = 'application/octet-stream'; // Default fallback type if unknown
             break;
     }
   
     // Request object to fetch the file details
     const request = {
         "docContentType": contentType,
         "docName": name,
         "docByteStream": "",
         "docFileName": name,
         "docUUID": uuid,
         "docId": null
     };
   
     // Call the service to get the file data using UUID
     this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
       console.log("API response: ", res);
   
       // Extract the base64 byte stream from the response
       const byteStream = res?.data?.docByteStream;
   
       if (byteStream) {
         // Convert the base64 byte stream into a Blob object
         debugger;
         let fileBlob = new Blob;
         if(contentType === "application/pdf"){
           
           fileBlob = new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'application/pdf' });
         }
         else if(contentType === "image/jpeg"){
           fileBlob =new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'image/jpeg' });
         }
   
   
         // Create a URL for the Blob
         const fileUrl = URL.createObjectURL(fileBlob);
   
         // Open the PDF in a new tab
         window.open(fileUrl, '_blank');
       } else {
         // Handle the case where no data was received
         console.error("No file data received or the file could not be found.");
       }
     }, (err) => {
       // Handle any errors that may occur during the API request
       console.error("Error fetching the PanCard document: ", err);
     });
   }
   //<!-- Change -- Aman -- End -->
 
 }
 