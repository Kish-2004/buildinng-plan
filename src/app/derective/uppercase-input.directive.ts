import { Directive,ElementRef, HostListener, Renderer2 } from '@angular/core';
import { NgControl } from '@angular/forms';
@Directive({
  selector: '[appUppercaseInput]',  
})
export class UppercaseInputDirective {
  constructor(private el: ElementRef, private ngControl: NgControl) { }
  @HostListener('input') onInput() {
    const value = this.el.nativeElement.value.toUpperCase();
    this.ngControl.control?.setValue(value, { emitEvent: false });
  }
}
