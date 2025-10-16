import { Injectable } from '@angular/core';
// import { ApiService } from 'path-to-your-api-service'; // Import the ApiService or adjust the path accordingly
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { McdService } from './mcd.service';


@Injectable({
  providedIn: 'root'
})
export class FileUploadConvertByteStreamToUUIDService {
  api:any=API_PATH
  constructor(private service: McdService,) {}

  convertByteStreamToUUID(
    fileData: any,
    event: any,
    docType: any
  ) {
    let jsonData = {
      docName: '',
      docFileName: fileData.name,
      docContentType: fileData.name.split('.')[1],
      docByteStream: event.target.result.split(',')[1],
    };
    return this.service.postService(this.api.reviseSanction.reviseDownloadData, jsonData);
  }


}
