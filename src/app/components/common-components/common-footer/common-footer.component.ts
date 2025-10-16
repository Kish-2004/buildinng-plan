import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-common-footer',
  templateUrl: './common-footer.component.html',
  styleUrls: ['./common-footer.component.scss']
})
export class CommonFooterComponent implements OnInit {

  hasClassValue:boolean=false;
  ngOnInit() {
    let values= localStorage.getItem("userData");
    if(values==null){
    }else{
      this.hasClassValue=true
    }
  }

}
