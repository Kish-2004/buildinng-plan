import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss']
})
export class PaymentComponent {
  showHeaderAndFooter:boolean = false;
  constructor(private router: Router) {
      if(this.router.url.includes('user-registration')){
       this.showHeaderAndFooter = true
      }
      else{
        this.showHeaderAndFooter = false;
      }

  }
}
