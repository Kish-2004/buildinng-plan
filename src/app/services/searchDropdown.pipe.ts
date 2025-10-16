import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchDropdown'
})
export class SearchDropdownPipe implements PipeTransform {
  // transform(titleCasing: string) {
  //   return titleCasing.toUpperCase();
  // }
  // transform(value: any, args?: any): any {
  //   return null;
  // }
  transform(items: any[], searchTxt: string): any[] {
    if(!items || !items.length) return items;
    if(!searchTxt || !searchTxt.length) return items;
    return items.filter(item => {
      return item.viewValue.toString().toLowerCase().indexOf(searchTxt.toLowerCase()) > -1
    });
  }

}
