import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  hasClassValue:boolean=false;
  ngOnInit() {
    let values= localStorage.getItem("userData");
    if(values==null){
    }else{
      this.hasClassValue=true
    }
  }
}
