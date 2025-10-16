// const API_GATEWAY = 'https://newgenobpsuat.mcd.gov.in:9003/'
// const API_GATEWAY = 'https://nexgenobps.mcd.gov.in:9003/'
const API_GATEWAY = 'http://localhost:9003/'
export const environment = {
  production: true,
  basePath: API_GATEWAY,
  basePathDD: API_GATEWAY,
  paymentPath: API_GATEWAY,
  basePathRelease: API_GATEWAY,
  basePathNOC: API_GATEWAY,
  paymentDetails: API_GATEWAY,
  confirmSelectDoc: API_GATEWAY,
  verifyDocs: API_GATEWAY,
  departmentRelease: API_GATEWAY,
  noc: API_GATEWAY,
  letter: API_GATEWAY,
  revenueReport: API_GATEWAY,
  searchReport: API_GATEWAY,
  basePathDDReg: API_GATEWAY,

  plinthIntimation: API_GATEWAY,
  dateSlotPlinth: API_GATEWAY,
  reviseSanction:API_GATEWAY,
  reviseSanction2: API_GATEWAY,
  seRegistration: API_GATEWAY,
  completionSaction:  API_GATEWAY,
  commonServices: API_GATEWAY,
  // inspection
  completionInspection:  API_GATEWAY,
  rejectionReapply: API_GATEWAY,
  rejectionReapplySaveDoc: API_GATEWAY,
  rejectionReapplyConfirmDoc: API_GATEWAY,
  baseuuid: API_GATEWAY,
  fireNOC:API_GATEWAY,

  additionAlteration:API_GATEWAY,
};



// ng build --base-href=/mcdnewgenobps/