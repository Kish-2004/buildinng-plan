import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedVariablesService {
getUserrole=new BehaviorSubject<string>('');
constructor() { }

}
