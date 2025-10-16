import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-town-law-plan',
  templateUrl: './town-law-plan.component.html',
  styleUrls: ['./town-law-plan.component.scss']
})
export class TownLawPlanComponent {
  state: any
  townObj: any
  lawObj: any
  constructor(private activatedRoute: ActivatedRoute, private router: Router) {
    this.state = history.state;
    console.log("history.state", this.state);

  }

  ngOnInit() {
    if (!this.state?.res) {
      this.router.navigate(['../'], { relativeTo: this.activatedRoute })
      return
    }
    this.townObj = this.state?.res[0];
    this.lawObj = this.state?.res[1];
    console.log("townObj", this.townObj);
    console.log("lawObj", this.lawObj);


  }


  downloadFile(base64Url: string, fileName: string) {
    console.log(fileName);

    const a: any = document.createElement('a')
    // a.href =  `data:application/pdf;base64,`+base64;

    a.href = `data:application/pdf;base64,` + base64Url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
  }

}
