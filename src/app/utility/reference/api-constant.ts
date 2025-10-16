import { environment } from 'src/environments/environment';

export const API_PATH = {
  // login
  LOGIN_API: environment.basePath + 'authenticate',
  // forgotPassword: environment.basePath + 'oserc/forgotPasswordSentOnMail',
  forgotPassword: environment.basePath + 'oserc/forgetPasswordSendKeyOnMailByLoginId',
  changePassword: environment.basePath + 'oserc/resetPasswordViaKey',
  // http://111.93.47.75:8081/password/resetPasswordViaKey
  logout: environment.basePath + 'jwt/logout',

  // registration
  registration: environment.basePathDDReg + 'registration/saveAES',

  getAllBuildingType: environment.basePathDD + 'obps/saral/buildingType/getAllBuildingType',
  getAllBuildingTypeNew: environment.basePathDD + 'obps/saral/newGenbuildingType',
  buildingSubType: environment.basePathDD + 'obps/saral/buildingSubType',
  undertaking: environment.basePathDD + 'obps/saral/undertaking/getAllUndertaking',
  namesOfRoad: environment.basePathDD + 'obps/saral/notifiedRoad',
  getStretch: environment.basePathDD + 'obps/saral/stretch?notifiedRoad=',
  saralZone: environment.basePathDD + 'obps/saral/erpzone/getAllErpZone',
  saralWard: environment.basePathDD + 'obps/saral/erpward',
  saralColony: environment.basePathDD + 'obps/saral/cnmcolony',
  saralSingleColony: environment.basePathDD + 'obps/saral/colony',
  district: environment.basePathDD + 'obps/saral/district/getDistict',
  submitSaralForm1: environment.basePathDD + 'obps/save/sanctionform',
  showSaralForm1: environment.basePathDD + 'obps/getAllReqDetails',
  showSaralForm1Gen: environment.basePathDD + 'obps/getBuildReqDetails',
  showSaralForm1PlanRelese: environment.basePathDD + 'obps/getPlanReleseReqDetails',
  showSaralForm1PlanReleseGen: environment.basePathDD + 'obps/getPlanReleseDetails',
  showSaralForm2: environment.paymentDetails + 'obps/getAllCaf2',   // ============================= remove ths slash in the end 
  supervisor2LicenceNo: environment.basePathDD + 'obps/saral/aes/allLicence',
  //supervisor2LicenceNoshowData: environment.basePathDD + 'obps/saral/sv/licenceNo',
  supervisor2LicenceNoshowData: environment.seRegistration + 'debarProfessional/sv/licenceNo',
  SELicenceData: environment.basePathDD + 'obps/saral/se/licenceNo',
  SE2LicenceNo: environment.basePathDD + 'obps/saral/se/getAllStructuralEngineer',
  dashboardSaralTableData: environment.basePathDD + 'obps/getUserDetails',
  errorFormPage: environment.basePathDD + 'obps/reupload/drawing',
  revisedErrorFormPage: environment.reviseSanction2 + 'obps/freshRevised/drawingReupload',
  saveCaf2: environment.basePathDD + "obps/save/sanctionform2",
  debarSubmit: environment.seRegistration + 'debarProfessional/saveDebaredProfessionalsDetails',
  debarLoginIdData: environment.seRegistration + 'registration/getLoginIdsByPanNumber',

  // file download
  getUUIDFileDocStreem: environment.basePathDD+"dms/getDocFromDMS",
  

  workFlowCaf2: environment.basePathRelease + "workflow/save/workflowDetails",
  nocDepartmentHistory: environment.departmentRelease + 'workflow/view/nocDepartmentHistory',

  dashboardSaralTableDataDep: environment.departmentRelease + 'workflow/dashboardData',



  DeptActivity: environment.basePathRelease + "workflow/view/DeptActivity",


  verifyDocuments: environment.verifyDocs + "confirm/update/updateDoc",

  paymentHistory: environment.paymentPath + "payment/view/getPaymentHistoryByRequestGenId",
  paymentReceiptDownload:environment.paymentPath+"payment/view/printReciptDetails",
  
  submitToDepartment: environment.basePathRelease + "workflow/save/submitToIntenalDept",
  getDetails: environment.basePathRelease + "workflow/view/WorkFlowHistory",
  deemedWorkFlowHist: environment.basePathRelease + "workflow/view/DeemedWorkFlowHist",
  deemedWorkFlowCheck: environment.basePathRelease + "workflow/view/checkDeemed",


  getInternalDept: environment.basePathRelease + "workflow/view/InternalDept",

  saveReferBack: environment.basePathRelease + 'workflow/save/referBackDetails',

  getStatus: environment.basePathRelease + "workflow/view/status",
  updateWFSchedule: environment.basePathRelease + "workflow/save/updateWFSchedule",


  updateFee: environment.paymentPath + "payment/update/amountUpdateByMCD",
  challanStatus: environment.paymentPath + 'payment/view/challanStatus',
  cancelChallan: environment.paymentPath + "payment/view/cancelChallan",
  saveReceiptDetails: environment.paymentPath + "payment/view/saveReceiptDetails",
  bankURL: environment.paymentPath + "payment/getAllPaymentModesByBankName",
  postJsonURL: environment.paymentPath + "payment/updatePG/getGatewayData",
  paymentParams: environment.paymentPath + "payment/prepareGatewayParameters",

  downloadFromUUID: environment.confirmSelectDoc + 'confirm/save/dms/getDocFromDMS',
  downloadFromUUIDCaf: environment.confirmSelectDoc + 'dms/getDocFromDMS',
  downloadLetter: environment.letter + 'letterObpSupport/getByteStreamByRequestId?requestId=',
  downloadRevisedLetters: environment.reviseSanction2 + 'obps/freshRevised/getAllDocUuidAndGenIdByChildGenId/',
  // noc
  nocDashboardLogin_API: environment.basePathNOC + 'noc/obpDashboard/toNocDashboardA',
  getNocStatus: environment.basePathNOC + 'noc/nocOpt/getEntryByBuildingPlanReqDetailGenId',
  postNocStatus: environment.basePathNOC + 'noc/nocOpt/saveEntry',
  uuidtodoc:environment.baseuuid+"obps/freshRevised/getDocumentFromDMS",
  Noc: {
    getMonumnets: `${environment.basePathNOC}noc/nocAsiMonument/getAsiNocMonumentList`,    
    saveFormAaiNoc: `${environment.basePathNOC}noc/nocAai/saveNocAai`,
    saveFormDmrcNoc: `${environment.basePathNOC}noc/nocDmrc/saveNocDmrc`,  
    saveFormAsiNoc: `${environment.basePathNOC}noc/nocAsi/saveNocAsi`, 
    saveFormDuacNoc: `${environment.basePathNOC}noc/nocDuac/saveNocDuac`, 
    saveFormRailwayNoc: `${environment.basePathNOC}noc/nocRailway/saveNocRailway`,
    nocApprovedReject: `${environment.basePathNOC}noc/nocOpt/approveOrRejectApi`,
    commonNOCApprovedReject: `${environment.basePathNOC}noc/updateCommonNOC/fetchStatusDeptResponse`,
    getNocPlanSanctionStatus: environment.basePathNOC + 'noc/nocOpt/getDisableStatusOptionByBuildingPlanReqDetailGenId',
    saveFormHccNoc: `${environment.basePathNOC}noc/nocHcc/saveNocHccForm`,
    saveFormCifNoc: `${environment.basePathNOC}noc/nocCif/saveCIFForm`,
    saveFormDfsNoc: `${environment.basePathNOC}noc/nocDfs/saveDFSForm`,
    saveFormDjbNoc: `${environment.basePathNOC}noc/nocDjb/saveDJBForm` 
  },
  applicaitonStatus:{
    submitForm:environment.revenueReport+'admin/dashApplicationStatusData'
  },
  RevenueReport: {
    getBuildingType: environment.revenueReport + 'data/buildingType',
    getBuildingSubType: environment.revenueReport + 'data/buildSubType',
    getZoneType: environment.revenueReport + 'data/zone',
    getModuleType: environment.revenueReport + 'data/module',
    getFormData: environment.revenueReport + 'admin/dashData'
  },
  Search: {
    getBuildingType: environment.searchReport + 'search/getAllBuildingTypeIsActiveYes?',    
    getBuildingSubType: environment.searchReport + 'search/getAllBuildingSubTypeByBuildingTypes?',
    getZoneType: environment.searchReport + 'search/getAllErpZones',
    getAllWards: environment.searchReport + 'search/getAllErpWardByZoneIds?',
    getAllDistrict: environment.searchReport + 'search/getAllObpNewGenDistrict',
    getApplicationStatus: environment.searchReport + 'search/getAllObpNewGenStatus',
    searchAllByPost: environment.searchReport + 'search/getSearchAllByPost',
  },
  completionCertificate: {
    completionDashboard: environment.completionSaction + 'obps/completionCert/getViewDataForcompletionCertDashboard',
    completionDashboardViewData: environment.completionSaction + 'obps/completionCert/getAllCompletionDataDetailsForCaf1AndCaf2',
    completionFormDataSubmitOnCAf1Caf2: environment.completionSaction + 'obps/completionCert/saveDataForCompletionCert',
    errorFormPage: environment.completionSaction + 'obps/completionCert/drawingReupload',
    inspectionSubmit: environment.completionInspection + 'deemed/get/CompletionCert/InspectionSave',
    inspectionView: environment.completionInspection + 'deemed/get/CompletionCert/InspectionView',
    generateDateSlotForCompletion: environment.completionInspection + 'deemed/get/CompletionCert/generateDateSlotForCompletion',
    getAdminITCharge: environment.paymentPath + 'payment/updatePG/getCompletionAdminCharges?',
    saveCompletionPlanFeeCharges: environment.paymentPath + 'payment/updatePG/saveCompletionPlanFeeCharges',
    savePaymentReciptCompletion: environment.paymentPath + 'payment/view/saveCompletionReceiptDetails',
    paymentHistoryCompletion: environment.completionSaction + 'obps/completionCert/paymet',
    // http://111.93.47.75:8091/payment/view/getCompletionPaymentHistoryByRequestGenId
    getCompletionInspectionDetailsDataFromGenId: environment.completionInspection + 'deemed/get/CompletionCert/getCompletionInspectionDetailsDataFromGenId',
    
  },

  
  Plinth : {
    plinthDashboardData: environment.plinthIntimation + 'common/plinth/getPlinthDashboardDetails',
    byteStreamToUuid: environment.plinthIntimation + 'common/plinth/saveDocument',
    byteStreamToUuidRemove: environment.plinthIntimation + 'common/plinth/removeDocument',
    plinthSubmit: environment.plinthIntimation + 'common/plinth/submitPlinth',
    daviationList: environment.plinthIntimation + 'common/plinth/deviationReasons',
    workFlowDetail: environment.basePathRelease + 'workflow/save/workflowDetails',
    generateDateSlot:environment.dateSlotPlinth + 'deemed/get/commonPlinth/generateDateSlotForPlinth',
    plinthInspectionView:environment.plinthIntimation + 'common/plinth/viewPlinthDocument?GenId=',
    plinthInspectionViewTwo:environment.plinthIntimation + 'common/plinth/viewCaf2?GenId=',
    plinthObservationView:environment.plinthIntimation + 'common/plinth/view/inspectionDetails',
    plinthDeviationSubmit:environment.plinthIntimation + 'common/plinth/submitPlinthInspection',
    plinthDeviationOldGenID:environment.plinthIntimation + 'common/utility/getbuildingPlanReqDetailGenIdDetails',
    // common/utility/getbuildingPlanReqDetailGenIdDetails?buildingPlanReqDetailGenId=303603
  },

  revisePlinth:{
    // http://111.93.47.75:9065/common/plinth/viewRevisePlinthDocument?GenId=304632
    plinthInspectionView:environment.plinthIntimation + 'common/plinth/viewRevisePlinthDocument?GenId=',
    plinthSubmit: environment.plinthIntimation + 'common/plinth/submitRevisePlinth',
  },

  reviseSanction : {
    reviseDashboardData : environment.reviseSanction + 'obps/freshRevised/getViewDataForFreshRevisedList',
    reviseDashboardViewData : environment.reviseSanction + 'obps/freshRevised/getAllDataDetailsForCaf1AndCaf2',
    reviseDownloadData: environment.reviseSanction + 'obps/freshRevised/saveDocumentInDMS',
    reviseSubmit:environment.reviseSanction + 'obps/freshRevised/saveDataForFreshRevised',
    reviseUrlApi:environment.reviseSanction + 'obps/freshRevised/getRequestStatusVersionByGenId',
  },
  SaralRevise : {
    saralReviseDashboardData: environment.commonServices + 'common/saralrevised/getSaralRevisedDashboardDetails',
    saralReviseSubmit: environment.reviseSanction + 'obps/saralrevise/saveSaralReviseCombineForm',
    convertToUuid: environment.commonServices + 'common/plinth/saveDocument',
    getAllSaralReviseData: environment.reviseSanction + 'obps/saralrevise/getSaralRevisedCombinedDetails' ,
  },
  // Registration : {
  //   verifyMobile: environment.seRegistration + 'SE/registration/SEcheckMobileNo',
  //   verifyPanNumber: environment.seRegistration + 'SE/registration/SEcheckpanNumber',
  //   verifyAadharNumber: environment.seRegistration + 'SE/registration/SEcheckAadharNumber',
  //   submitRegisterForm: environment.seRegistration + 'SE/registration/saveSE',
  //   converToUuidReg: environment.seRegistration+'registration/saveDocument',
  // },

  Registration : {
    verifyMobile: environment.seRegistration + 'SE/registration/SEcheckMobileNo',
    verifyPanNumber: environment.seRegistration + 'SE/registration/SEcheckpanNumber',
    verifyAadharNumber: environment.seRegistration + 'SE/registration/SEcheckAadharNumber',
    submitRegisterForm: environment.seRegistration + 'SE/registration/saveSE',
    submitRenewalSEForm: environment.seRegistration + 'SE/registration/saveRenewalSE',
    submitRenewalEngineerForm: environment.seRegistration+'registration/saveEngineerRenewal',
    submitRenewalSuperVisiorForm: environment.seRegistration+'registration/saveSuperVisiorRenewal',
    submitRenewalArchitectForm: environment.seRegistration+'registration/saveArchitectRenewal',

    submitEngineerRegisterForm: environment.seRegistration + 'registration/saveEngineer',
    submitSupervisiorRegisterForm: environment.seRegistration + 'registration/saveSuperVisior',
    submitArchitectRegisterForm: environment.seRegistration + 'registration/saveArchitect',
    registrationPaymentCost:environment.seRegistration + 'payment/aes/registration/getProfessionalFeesDetailsByCategory',
    // registrationPaymentCostAes:environment.registrationChargeAes + 'payment/aes/registration/getProfessionalFeesDetailsByCategory',
    bankURL: environment.paymentPath + "payment/se/registration/getAllPaymentModesByBankName",
    paymentParamsSE: environment.seRegistration + 'payment/se/registration/prepareGatewayParameters',
    paymentParamsAES: environment.seRegistration + 'payment/aes/registration/prepareGatewayParameters',
    registrationDashboard: environment.basePathRelease + 'se/RegWorkflow/dashboardData',
    ASEDashboard : environment.basePathRelease + 'workflow/reg/dashboardData',
    SEupdateDOC: environment.basePathRelease + 'se/workflow/reg/update/Doc',
    AESupdateDoc: environment.basePathRelease + 'aes/workflow/reg/update/Doc',
    workflowSaveSubmitButton: environment.basePathRelease + 'se/workflow/registration/save',
    workFlowHistorySE : environment.basePathRelease + 'se/workflow/reg/view/workFlowHistory',
    workFlowHistoryAES : environment.basePathRelease + 'workflow/reg/view/workFlowHistory',
    registrationPaymentDetails: environment.paymentPath + "payment/se/registration/updatePaymentDetails",
    renewalPaymentDetails: environment.paymentPath + "payment/se/registration/updateRenewalPaymentDetails",
    renewalPaymentDetailsAes:environment.paymentPath + "payment/aes/registration/updateRenewalPaymentDetails",
    registrationPaymentAesDetails: environment.seRegistration + "payment/aes/registration/updatePaymentDetails",
    saveRegistrationAesReceiptDetails: environment.seRegistration + "payment/aes/registration/saveRegistrationReceiptDetails",
    paymentDetails: environment.seRegistration + "payment/se/registration/getPaymentDetailBySeGenId",
    paymentASEDetails:environment.seRegistration+'payment/aes/registration/getPaymentDetailByAESRegGenId',
    referBackASE: environment.basePathRelease+'workflow/registration/regReferBack',

    saveReceiptDetails: environment.paymentPath + "payment/se/registration/saveRegistrationReceiptDetails",
    startWorkFlow: environment.basePathRelease + "se/workflow/registration/save",
    AESStartWorkFlow: environment.basePathRelease + "workflow/registration/save",
    converToUuidReg: environment.seRegistration+'registration/saveDocument',
    statusAES: environment.seRegistration+'registration/getRegStatus',
    aadharCheckAES : environment.seRegistration+'registration/AEScheckAadharNumber',
    mobileCheckAES : environment.seRegistration+'registration/AEScheckMobileNo',
    panNumberCheckAES : environment.seRegistration+'registration/AEScheckPanNumber',
    feeCalculator : environment.seRegistration+'registration/feeCalculator',
    docRework:environment.basePathRelease + "workflow/registration/docRework",
    docSeRework:environment.basePathRelease + "se/workflow/registration/sedocRework",
    checkRenewalRegistration: environment.seRegistration +'registration/getRenewalDetailsByLoginId',
    checkSERenewalRegistration:environment.seRegistration + 'SE/registration/getSERenewalDetailsByLoginId',
    checkRegistrationExpiry: environment.seRegistration + 'registration/checkExpairyUser',
    AESstatus:environment.seRegistration+'registration/AESgetRegStatus',
    AESgetRegDetails:environment.seRegistration + 'ownerDetails/AESgetRegDetails',
    getDSDetailsByRequestID:environment.seRegistration + 'registration/getDSDetailsByRequestID'
  },

  planReleaseLists:{
    submitForm:environment.revenueReport+'admin/dashReleasedPlanListData'
  },

  rejectionReapply : {
    rejectionReapplyDashboardData: environment.rejectionReapply + 'obps/rejection/getRejectionDashBoardDetails',
    getAllRejectionReapplyData : environment.rejectionReapply + 'obps/rejection/getAllDetailsCafForm/',
    postRejectionreapplyData : environment.rejectionReapply + 'obps/rejection/rejectionReapplySave',
    attachDrwaingPdf :  environment.rejectionReapplySaveDoc + 'confirm/save/confirmDocSave',
    getRejectionHistoryData : environment.rejectionReapply + 'obps/rejection/getAllRequestVersionByReqId',
    saveNOCDoc:environment.rejectionReapply + 'workflow/view/nocDepartmentHistory',
    errorFormPage: environment.rejectionReapply + 'obps/rejection/drawingReupload'
  },

  hcc:{
    saveDocument:environment.basePathNOC+'noc/nocHcc/saveHCCDocument',
    removeDocument:environment.basePathNOC+'noc/nocHcc/removeHCCDocument'
  },

  djb: {
    rederectUrl: environment.basePathNOC + 'noc/nocDjb/djbIntegrationUrlRedirect',
    saveDocument:environment.basePathNOC+'noc/nocDjb/saveDJBDocument',
    removeDocument:environment.basePathNOC+'noc/nocDjb/removeDJBDocument'
  },
  cif:{
    saveDocument:environment.basePathNOC+'noc/nocCif/saveCIFDocument',
    removeDocument:environment.basePathNOC+'noc/nocCif/removeCIFDocument'
  },
  dfs:{
    saveDocument:environment.basePathNOC+'noc/nocDfs/saveDFSDocument',
    removeDocument:environment.basePathNOC+'noc/nocCif/removeCIFDocument'
  },
  debarProfessional:{
    getUserData:environment.seRegistration+'debarProfessional/getClubbedProfList',
    allZoneList:environment.seRegistration+'debarProfessional/allZoneList',
    saveDebaredProfessionalsDetails:environment.seRegistration+'debarProfessional/saveDebaredProfessionalsDetails',
    logiIdByPanNumber:environment.seRegistration +'registration/getLoginIdsByPanNumber',
    debarLoginId:environment.seRegistration +'registration/getAESDetails',
    debarSeLoginId:environment.seRegistration +'SE/registration/getSeRegistrationDetail',
    profsnlDetailByLoginId:environment.seRegistration +'registration/getSeRegistrationDetail',
    debarProfessionalList: environment.seRegistration + 'debarProfessional/getAllDebaredProfessionalsDetails',
    debarProfessionalDashboard: environment.seRegistration + 'debarProfessional/getDebaredListForRevoke',
    debarProfessionalloginData: environment.seRegistration + 'debarProfessional/getDebarDetailsOfAESSEByLicenceNo',
    debarRevokeSubmit: environment.seRegistration + 'debarProfessional/revokeDebaredProfessionalsDetails',
  }, 
  fireNOC:{
    getPaymentDetails:environment.fireNOC+'fireNoc/payment/getProfessionalFeesDetailsByCategory',
    getPaymentBankDetails:environment.fireNOC+'fireNoc/payment/getAllPaymentModesByBankName',
    getprepareGateway:environment.fireNOC+'fireNoc/payment/prepareGatewayParameters',
    updatePaymentDetails:environment.fireNOC+'fireNoc/payment/updatePaymentDetails',
    saveRegistrationReceipt:environment.fireNOC+'fireNoc/payment/saveRegistrationReceiptDetails',
    fireNocDashboard:environment.fireNOC+'fireNocDashboard/architectDashboardData',
    fireNocAEDashboard:environment.fireNOC+'fireNocDashboard/AE_DashboardData',
    saveInspectionReport: environment.fireNOC+'fireNoc/saveInspectionReport',
    workflowStart:environment.fireNOC+'fireNoc/workflow/save',
    saveFireNoc:environment.fireNOC+'fireNoc/saveFireNoc',
    ownerData: environment.fireNOC + 'fireNoc/getFirenocRequestById',
    applicantsData: environment.fireNOC + 'fireNoc/getfireNocApplicantById',
    sanctionsData: environment.fireNOC + 'fireNoc/getSanctionDetailById',
    fireNocStatus: environment.fireNOC + 'fireNoc/getFireNocStatusById',
    fireNoc: environment.fireNOC + 'fireNoc/getfireNocDetailById',
    property: environment.fireNOC + 'fireNoc/getPropertyDetailById',
    establishment: environment.fireNOC + 'fireNoc/getFireNocEstablishmentById',
    generateDateSlotForPlinth: environment.fireNOC + 'fireNoc/generateDateSlotForPlinth/',
    workFlowHistory:environment.fireNOC+'fireNoc/workflow/workFlowHistory',
    saveDfsNoc:environment.fireNOC+'fireNoc/saveDfsNoc',
    getInspectionDetails:environment.fireNOC+'fireNoc/getInspectionDetailsDataFromGenId',
    getMultipleBasementAreaById:environment.fireNOC + 'fireNoc/getFireNocMultipleBasementAreaById',
    getFireNocMultipleClassroomArea:environment.fireNOC + 'fireNoc/getFireNocMultipleClassroomAreaById',
    getMultipleFloorWiseArea:environment.fireNOC + 'fireNoc/getMultipleFloorWiseAreaById',
    saveFileDocs:environment.fireNOC + 'fireNoc/saveFileDoc',
    fireNocDfsdashboard:environment.fireNOC + 'fireNocDashboard/dfsDashboardData',
    saveFirenocRegistation: environment.fireNOC + 'fireNoc/saveFirenocRegistation'
  },
  propertyOwner:{
    saveOwnerDetail: environment.fireNOC + 'fireNoc/saveOwnerDetail',
    fireNocOwnerDashboard: environment.fireNOC + 'fireNocDashboard/getDashboardData',
    ownerDetail: environment.fireNOC + 'fireNoc/getOwnerDetailByLoginId',
    getArchitect: environment.fireNOC + 'fireNoc/getAllSV',
    saveFirenocOAA: environment.fireNOC + 'fireNoc/saveFirenocOAA',
    updateArchitect:environment.fireNOC + 'fireNoc/updateArchitect',
    getOwnerMobile: environment.seRegistration + 'ownerDetails/getUserInfo',
    getRequestDetails:environment.seRegistration +'ownerDetails/detailsByMob/',
    saveOwnerFormRequest:environment.fireNOC + 'firenocCitizen/Owner/saveOwnerTempDetail',
    ownerTempReqData: environment.fireNOC + 'firenocCitizen/Owner/getOwnerByCreatedBy',
    archTempReqData: environment.fireNOC + 'firenocCitizen/Owner/getOwnerByUpdatedBy',
    ownerTempView:environment.fireNOC + 'firenocCitizen/Owner/getOwnerTempDetail',
    tempArchUpdate: environment.fireNOC + 'firenocCitizen/Owner/updateTempArchitect',
    tempDashboardUpdate: environment.fireNOC + 'firenocCitizen/Owner/updateRequestGenId'
  },
  additionAlteration:{
    additionAlterationDashboard: environment.additionAlteration + 'common/additionAlteration/getAdditionAlterationDashboardDetails?',
    saveDataForAdditionAlteration: environment.additionAlteration + 'obps/additionalteration/saveDataForAdditionAlteration',
    additionAlterationDmsInsert: environment.additionAlteration + 'obps/additionalteration/saveDocumentInDMS',
    additionAlterationDmsGet: environment.additionAlteration + 'obps/additionalteration/getDocumentFromDMS',
    getAlterationCharges: environment.paymentPath + 'payment/updatePG/getAlterationCharges?',
    getAllDataDetailsForCaf1AndCaf2: environment.paymentPath + 'obps/additionalteration/getAllDataDetailsForCaf1AndCaf2/',
  }
}