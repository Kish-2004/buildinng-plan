

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Observable } from 'rxjs/internal/Observable';
import { environment } from "../../environments/environment"
@Injectable({
  providedIn: 'root'
})
export class McdService {
  // private userSubject: BehaviorSubject<''> | undefined;
  // public user: Observable<''> | undefined;
  _isAcriveUser = new BehaviorSubject('');
  ownerDashboard:boolean = false;
  tempId:any;
  disableButton: boolean = false;
  constructor(private http: HttpClient) { }

  getService(url: any, params: any) {
    return this.http.get(url, {
      params: params
    });
  }
  postPutService(url: any, urlparams: any) {
    let params = new HttpParams();
    for (const key in urlparams) {
      if (urlparams.hasOwnProperty(key)) {
        params = params.append(key, urlparams[key]);
      }
    }
  
    
    return this.http.put(url, null, { params });
  }

  getDService(url: any, params: any) {
    return this.http.get(url + '/' + params);
  }

 getReviseViewService(url: any, params: any) {
  return this.http.get(url + '/' + params);
 }

  getSearchData(url: any, params: any) {
    return this.http.get(url + params);
  }
  getDataService(url: any, params: any) {
    return this.http.get(url + params);
  }
  getDeptDashboard(url: any, params: any) {
    return this.http.post(url, params);
  }
  getServe(url: any) {
    return this.http.get(url);
  }


  postService(url: any, data: any) {
    // console.log(url);
    // console.log(data);
    //console.log('+++++++++++++',this.http.post(url, data))
    return this.http.post(url, data);
  }
  postParamService(url: any, data: any,urlparams:any) {
    // console.log(url);
    // console.log(data);
    //console.log('+++++++++++++',this.http.post(url, data))
    let params = new HttpParams();
    for (const key in urlparams) {
      if (urlparams.hasOwnProperty(key)) {
        params = params.append(key, urlparams[key]);
      }
    }
    return this.http.post(url, data, { params });
  }
  viewOwnerRegisterData(url: any){
    return this.http.get(environment.fireNOC + `fireNoc/getOwnerDetailByLoginId${url}`);
  }


  getReviseDashboardData(url: any,data:any){
    return this.http.post(url,data);
  }

  reviseApiLink(url:any,data:any){
     return this.http.post(url,data);
  }

  nocLoginDashboard(url: any, data: any) {
    console.log(url);
    console.log(data);
    return this.http.post(url, data);
  }

  postBankName(url: any, data: any) {
    return this.http.post(url, data);
  }
  postJSON(url: any, data: any) {
    return this.http.post(url, data);
  }
  getIValue(url: any, data: any) {
    return this.http.post(url, data);
  }

  // getSaralForm1() {
  //   return this.http.get("http://172.18.1.175:8001/confirm/saralConfirmDoc/1");
  // }


  postCSD(data: any) {
    return this.http.post(environment.confirmSelectDoc + "confirm/save/confirmDocSave", data);
    //return this.http.post('http://172.18.1.171:9002/confirm/save/confirmDocSave', data);
  }

  postReferBackSCD(data: any) {
    return this.http.post(environment.confirmSelectDoc + "confirm/update/updateDoc", data);

  }

  getPaymentDetails(data: any) {
    return this.http.post(environment.paymentPath + "/view/printReciptDetails", data)
  }

  postDebarSubmit(url: any, data: any) {
    return this.http.post(url, data)
  }
  postRevokeSubmit(url: any, data: any) {
    return this.http.post(url, data)
  }

  getPaymentCharges(reqId: string) {   
    return this.http.get(`${environment.paymentDetails}obps/saral/paymet/${reqId}`)
      //return this.http.get(`http://172.18.1.171:8091/obps/saral/paymet/${reqId}`)
  }

  postRailway(url: any, data: any) {
    return this.http.post(url, data);
  }
  viewRailwaySubmitData(url: any) {
    return this.http.get(environment.basePathNOC + `noc/nocRailway/${url}`);
  }

  postDuac(url: any, data: any) {
    return this.http.post(url, data);
  }

  viewDMRCSubmitData(url: any) {
    // console.log(url);
    return this.http.get(environment.basePathNOC + `noc/nocDmrc/${url}`);
  }

  viewDUACSubmitData(url: any) {
     console.log(environment.basePathNOC +  `noc/nocDuac/${url}`);
    return this.http.get(environment.basePathNOC + `noc/nocDuac/${url}`);
  }

  viewASISubmitedData(url: any) {
    return this.http.get(environment.basePathNOC + `noc/nocAsi/${url}`);
  }
  viewAaISubmitedData(url: any) {
    console.log(environment.basePathNOC +  `noc/nocAai/${url}`);
    return this.http.get(environment.basePathNOC + `noc/nocAai/${url}`);
  }

  ASINocSubmitApproveReject(url: any,data:any) {
   // console.log(environment.basePathNOC + `noc/updateNmaNOC/${url}`+data);
    return this.http.post(environment.basePathNOC + `noc/updateNmaNOC/${url}`+ data,null);
  }

  postCaf2(url: string, data: any) {
    return this.http.post(url, data);

  }

  postViewSCD(data: any) {
    // return this.http.post("http://172.18.1.199:9002/confirm/view/viewDocuments", data);
     return this.http.post(environment.verifyDocs + "confirm/view/viewDocuments", data);
    //return this.http.post('http://172.18.1.171:9002/confirm/view/viewDocuments', data);
  }

  getServiceURL(url: any) {
    return this.http.get(url)
  }
  timeConvert(t1: any, t2: any) {
    const diff = Math.max(t1, t2) - Math.min(t1, t2)
    const SEC = 1000, MIN = 60 * SEC, HRS = 60 * MIN

    const hrs = Math.floor(diff / HRS)
    const min = Math.floor((diff % HRS) / MIN).toLocaleString('en-US', { minimumIntegerDigits: 2 })
    const sec = Math.floor((diff % MIN) / SEC).toLocaleString('en-US', { minimumIntegerDigits: 2 })
    const ms = Math.floor(diff % SEC).toLocaleString('en-US', { minimumIntegerDigits: 4, useGrouping: false })

    return `${hrs}:${min}:${sec}.${ms}`


  }
 viewRegisterUserData(url: any){
    return this.http.get(environment.seRegistration + `SE/registration/getSeRegistrationDetail${url}`);
  }


  viewRegisterUserAesData(loginId:any){
    return this.http.get(environment.seRegistration + `registration/getAESDetails${loginId}`);
  }
  //Rejection Re-apply APIs - 

  //API to fetch dashboard data--
  getRejectionReapply(url: any, params: any) {
    return this.http.post(url + params, null);
  }

  getViewEng(url:any){
    return this.http.get(url);
  }


  //API to fetch CAF details--
  getRejectionReapplyCAFData(url: any, params: any) {
    return this.http.get(url + params);
  }

  //API to submit Rejection reapply Data--
  postRejectionReapply(url: any, data: any){
    return this.http.post(url, data);
  }

  //API TO Save attachment and pdf--

  saveAttachmentPdfService(url: any, data: any) {
    return this.http.post(url, data);
  }

  //API to get Rejection Reapply History--

  getRejectionHistory(url:any,data:any){
    return this.http.post(url,data);
 }

  //API for Save Confirm Select Document--
 postRejectionReapplyCSD(data: any) {
  return this.http.post(environment.rejectionReapplyConfirmDoc + "confirm/save/confirmDocSave", data);
  }

  //API to view Save Confirm Document--
  getRejectionReapplyViewSCD(data: any) {
    return this.http.post(environment.rejectionReapplyConfirmDoc + "confirm/view/viewDocuments", data);
    }

  //NOC --

  postNOCService(url: any, data: any) {
    return this.http.post(url, data);
  }

  //CIF NOC API-
  viewCifSubmitedData(url: any) {
    console.log(environment.basePathNOC +  `noc/nocCif/${url}`);
    return this.http.get(environment.basePathNOC + `noc/nocCif/${url}`);
  }

  generateDateSubmitedData(url: any,pathParm: any) {

    return this.http.post(url+pathParm,null);

  }

  //DFS NOC --

  
  viewDfsSubmitedData(url: any) {
    console.log(environment.basePathNOC +  `noc/nocDfs/${url}`);
    return this.http.get(environment.basePathNOC + `noc/nocDfs/${url}`);
  }

  //HCC NOC--

  viewHccSubmitedData(url:any){
    return this.http.get(environment.basePathNOC + `noc/nocHcc/${url}`);
  }

  //DJB NOC--

  viewDjbSubmitedData(url: any) {
    console.log(environment.basePathNOC +  `noc/nocDjb/${url}`);
    return this.http.get(environment.basePathNOC + `noc/nocDjb/${url}`);
  }

  getUuidtoDocService(url: any, data: any) {
    return this.http.post(url,data);
   }
   paymentType:any;
   setPaymentType(paymentType:any){
    this.paymentType = paymentType;
   }
   getPaymentType(){
     return this.paymentType;
   }
   isRenewalType:any;
   setRenewal(isRenewalType:any){
      this.isRenewalType=isRenewalType;
   }
   getRenewal(){
    return this.isRenewalType;
   }

   planGenId:any

   setFireNoc(planGenId:any){

    this.planGenId=planGenId

   }

   getFireNoc(){

    return this.planGenId;

   }

   loginId:any

   setLoginIdNoc(loginId:any){

    this.loginId=loginId

   }

   getLoginIdNoc(){

    return this.loginId;

   }

   
  paymentStatusCode:any
  public getPaymentStatus(){
     return this.paymentStatusCode;
  }
  public setPaymentStatus(paymentStatusCode:any){
    this.paymentStatusCode=paymentStatusCode;
  }
}



//
// getService(url:any,params:any){
//   return this.http.get(url,{params:params});
// }

// getDService(url:any,params:any){
//   return this.http.get(url+'/'+params);
// }

// postService(url:any,data:any){
//   console.log(url)
//   return this.http.post(url,data);
// }

// getDataService(url:any,params:any){
//   return this.http.get(url+params);
// }