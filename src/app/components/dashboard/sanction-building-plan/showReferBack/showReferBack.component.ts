import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-showReferBack',
  templateUrl: './showReferBack.component.html',
  styleUrls: ['./showReferBack.component.scss']
})
export class ShowReferBackComponent implements OnInit {
  // @Input() getCafTwoData:any
  isCafTwoData:boolean=false;
  isNocView:boolean=false;
  // receivedData: string | undefined;
    constructor() { }

  ngOnInit() {
  }
  
  cafTwoData(data: string) {
    // this.receivedData = data;
    if(data!=null||data!=undefined||data!=''){
      this.isCafTwoData=true
    }
    // console.log("this.receivedData", this.receivedData)
  }
  
  nocView(data: string) {
    // this.receivedData = data;
    if(data!=null||data!=undefined||data!=''){
      this.isNocView=true
    }
    console.log("nocViewData", data)
  }

}
