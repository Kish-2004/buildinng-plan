import { ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
export class CustomValidator {

  static validateCoordinate(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: boolean } | null => {
      if (Number.isInteger(control.value)) {
        return { ValueMustBeDecimal: true };
      }
      console.log("---***---", (control.value as Number).toString().split('.')[1])
      if (control.value && (control.value as Number).toString().split('.')[1].length > 7) {
        return null;
      }

      return { ValueFormatIncorrect: true };
    };
  }

  static requiredYesOrNo(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: boolean } | null => {

      if (control.value == 'Y' || control.value == 'N') {
        return null
      }

      return {
        ValueError: true
      };
    };
  }
  static validateArray() {
    return (control: AbstractControl) => {
      const obj = control.value;
      const latitude = obj.filter((o: any) => {
        return o.latitude || o.latitudeSS || o.latitudeSs|| o.latitudeMM || o.latitudeMm|| o.latitudeDD || o.latitudeDd
      }).map((o: any) => {
        return o.latitude || o.latitudeSS || o.latitudeSs|| o.latitudeMM || o.latitudeMm|| o.latitudeDD || o.latitudeDd
      })
      const longitude = obj.filter((o: any) => {
        return o.longitude || o.longitudeSS || o.longitudeSs|| o.longitudeMM || o.longitudeMm|| o.longitudeDD || o.longitudeDd
      }).map((o: any) => o.longitude || o.longitudeSS || o.longitudeSs|| o.longitudeMM || o.longitudeMm|| o.longitudeDD || o.longitudeDd)
      const fullArray = [...longitude, ...latitude];
      // if ((new Set(latitude)).size !== latitude.length || (new Set(longitude)).size !== longitude.length|| (new Set(fullArray)).size !== longitude.length ) {

      //   return { SameValueFound: true };
      // }

      const duplicate = fullArray.filter((item, index) => fullArray.indexOf(item) !== index && item.size === item.length);
      if (duplicate.length > 0) {
        return { SameValueFound: true };
      }

      return null
    }
  }
  static validateArray2() {
    return (control: AbstractControl): ValidationErrors | null => {
      const obj = control.value as any[];
      const fullArray: string[] = [];

      for (const o of obj) {
        if (o.latitude || o.latitudeSS || o.latitudeSs || o.latitudeMM || o.latitudeMm || o.latitudeDD || o.latitudeDd) {
          const latitudeKey = o.latitude || o.latitudeSS || o.latitudeSs || o.latitudeMM || o.latitudeMm || o.latitudeDD || o.latitudeDd;
          fullArray.push(latitudeKey);
        }

        if (o.longitude || o.longitudeSS || o.longitudeSs || o.longitudeMM || o.longitudeMm || o.longitudeDD || o.longitudeDd) {
          const longitudeKey = o.longitude || o.longitudeSS || o.longitudeSs || o.longitudeMM || o.longitudeMm || o.longitudeDD || o.longitudeDd;
          fullArray.push(longitudeKey);
        }
      }

      const duplicate = fullArray.filter((item, index) => fullArray.indexOf(item) !== index);

      if (duplicate.length > 0) {
        return { SameValueFound: true };
      }

      return null;
    };
  }
  static maxLengthValidator(maxLength: number) {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const value = control.value;
      if (value && value.toString().length > maxLength) {
        return { 'maxlength': { 'requiredLength': maxLength, 'actualLength': value.toString().length } };
      }
      return null;
    };
  }
  



  // static validateArray() {
  //   return (control: AbstractControl) => {
  //     const array = control.value;      
  //     const coordinates = new Set();
  //     for(const obj of array){       
  //       const lat = obj.latitudeSS;
  //       const long = obj.longitudeSS;
  //       console.log(coordinates.has(lat));
  //       if(coordinates.has(lat) || coordinates.has(long) || lat === long){
  //         return { SameValueFound: true };
  //     }
  //     if (lat) coordinates.add(lat);
  //     if (long) coordinates.add(long);
  //     }
  //     return null
  //   }
  // }

}