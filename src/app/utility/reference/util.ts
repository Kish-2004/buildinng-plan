import { Injectable } from "@angular/core";
import { FormArray } from "@angular/forms";
import { DomSanitizer } from "@angular/platform-browser";
import { Router } from "@angular/router";
import * as CryptoJS from 'crypto-js';
import { Observable, Subject } from 'rxjs';
@Injectable({
    'providedIn': 'root'
})
export class UtililtyFunctions {
    errorMsg: any = 'Please fill Required details.';
    IsTextValidMsg: any = 'This field accept string, numbers -,.&()/';
    IsTextValidMsgColl: any = 'This field accept string, numbers -,()';
    IsTextValidMsgSub: any = 'This field accept string, numbers -,().';
    IsNameValidMsg: any = 'This field accept string, numbers and .';
    IsRequiredMsg: any = 'This field is required';
    IsMobileNoValidMsg: any = 'Mobile number should be integers and start from 6 to 9';
    IsEmailValidMsg: any = 'Please enter a valid email address';
    IsNumberMsg: any = 'This field accept numbers';
    IsTextFieldValidMsg: any = 'This field accept string, numbers and special characters';
    subMenuList = [];
    currentUrl:any;
    currentMenuList: any;
    authorizationData: any;
    private subject = new Subject<any>();
    constructor(private router: Router, private sanitizer: DomSanitizer) { }



}