import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideEmail'
})
export class HideEmailPipe implements PipeTransform {

  transform(email: string): string {
    console.log("pipe", email);

    if (!email) return '';
    // const parts = email.split('@');
    // const username = parts[0];
    // const domain = parts[1];
    // const hiddenUsername = username.substring(0, 2) + '*'.repeat(username.length - 4) + username.slice(-2);
    // const hiddenDomain = domain.substring(0, 2) + '*'.repeat(domain.length - 2) + domain.slice(-2);
    // return hiddenUsername + '@' + hiddenDomain;

    const atIndex = email.indexOf('@');
    const username = email.slice(0, atIndex);
    const domain = email.slice(atIndex + 1);
    console.log("username", username);
    console.log("atIndex", atIndex);
    console.log("domain", domain);

    // Determine the number of characters to retain at the start and end
    const numToShow = Math.min(2, username.length - 1); // At least 1 character should be visible
    const numToHide = Math.max(0, username.length - numToShow); // Ensure numToHide is not negative
    let hiddenUsername='';
    if (atIndex <= 3) {
      hiddenUsername = username.slice(0, numToShow) + '*'// Keep the last character visible
    } else {
      hiddenUsername = username.slice(0, numToShow) + '*'.repeat(numToHide) + username.slice(-1); // Keep the last character visible
    }
    const hiddenDomain = domain.slice(0, 2) + '*'.repeat(Math.max(0, domain.length - 2)) + domain.slice(-2);

    return hiddenUsername + '@' + hiddenDomain;
  }

}
