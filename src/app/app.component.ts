import { Component, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { BnNgIdleService } from 'bn-ng-idle'; // import it to your component
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'mcd';
  getJwtToken: any;
  getJwtTokenTime: any = 0
  userActivityTimer: any;
  maxInactivityTime = 18000; // 5 hourse in seconds
  // maxInactivityTime = 1800; // 30 minutes in seconds
  // maxInactivityTime = 180; // 3 minutes in seconds
  // @HostListener('window:beforeunload', ['$event'])
  // windowOnUnload() {
  //   localStorage.removeItem('userData');
  //   // this.router.navigate(['login']);
  // }
  constructor(private router: Router, private bnIdle: BnNgIdleService) {
    this.router.events.subscribe((ev) => {
      if (ev instanceof NavigationEnd) {
        const user = JSON.parse(localStorage.getItem('userData') || '{}');
        /////
        // if (this.isTokenExpired(user.jwtToken)) {
        //   localStorage.clear();
        //   this.router.navigate(['login']);
        // }
        /////
        const MCD_Employee = !isNaN(
          parseFloat(user?.mcdApplicationUser?.biometricId)
        );
        if (String(ev.url).includes('/main/dashboard') && MCD_Employee) {
          console.log('user is MCD_Employee and NOT allowed to view this page');
          this.router.navigate(['main/department']);
        } else if (
          String(ev.url).includes('/main/department') &&
          !MCD_Employee
        ) {
          this.router.navigate(['main/dashboard']);
        }
      }
    });
  }


  isTokenExpired(token: string): boolean {
    if (!token) return true;
    const decodedToken = JSON.parse(atob(token.split('.')[1]));
    const expirationTime = decodedToken.exp;
    const currentTime = Math.floor(Date.now() / 1000);
    return expirationTime < currentTime;
  }
  // initiate it in your component OnInit
  ngOnInit(): void {
    // this.bnIdle.startWatching(30000).subscribe((isTimedOut: boolean) => {
    //   // alert()
    //   if (isTimedOut) {
    //     localStorage.removeItem('userData');
    //     this.router.navigate(['login']);
    //     this.bnIdle.stopTimer()
    //   }
    // });
    this.bnIdle.startWatching(30000).subscribe((isTimedOut: boolean) => {
      if (isTimedOut) {
        this.logoutAndClearLocalStorage();
      }
    });

    // Start the initial inactivity timer
    this.startInactivityTimer();
    this.getJwtToken = JSON.parse(localStorage.getItem('userData') || "{}");
    // this.timeCalculateJWT(this.getJwtToken.jwtToken || null)
    // console.log("this.getJwtToken", this.getJwtTokenTime)
    // if (this.getJwtTokenTime <= 0) {
    //   this.logoutAndClearLocalStorage()
    // }
  }
  // Use HostListener to detect user activity
  @HostListener('window:mousemove', ['$event'])
  @HostListener('window:click', ['$event'])
  @HostListener('window:keydown', ['$event'])
  onUserActivity(event: MouseEvent | KeyboardEvent) {
    // Reset the inactivity timer on user activity
    this.resetInactivityTimer();
    // if (this.getJwtTokenTime <= 0) {
    //   // this.logoutAndClearLocalStorage()
    //   console.error("your token is expaire")
    // }
  }

  // Clear local storage and redirect to login
  logoutAndClearLocalStorage() {
    localStorage.removeItem('userData');
    this.router.navigate(['login']);
    console.log('Logout due to inactivity');
  }
  timeCalculateJWT(token: any) {
    if (!token) {
      console.log('Token is null');
      return;
    }
    try {
      const jwtToken = JSON.parse(atob(token.split('.')[1]));
      const expirationTimeInSeconds = jwtToken.exp;
      const currentTimeInSeconds = Math.floor(Date.now() / 1000);
      const timeDifferenceInSeconds = expirationTimeInSeconds - currentTimeInSeconds;
      this.getJwtTokenTime = timeDifferenceInSeconds;
      console.log("Time Difference (seconds):", this.getJwtTokenTime);
    } catch (error) {
      console.error('Error parsing JWT token:', error);
    } 
    // const jwtToken = JSON.parse(atob(token.split('.')[1]));
    // // const jwtToken = token
    // const expirationTimeInSeconds = jwtToken.exp;
    // const currentTimeInSeconds = Math.floor(Date.now() / 1000);
    // const timeDifferenceInSeconds = expirationTimeInSeconds - currentTimeInSeconds;
    // this.getJwtTokenTime = timeDifferenceInSeconds
    // console.log("Time Difference (seconds):", jwtToken);
  }

  // Reset the inactivity timer
  resetInactivityTimer() {
    clearTimeout(this.userActivityTimer);
    this.startInactivityTimer();
  }

  // Start the inactivity timer
  startInactivityTimer() {
    this.userActivityTimer = setTimeout(() => {
      this.logoutAndClearLocalStorage();
    }, this.maxInactivityTime * 1000); // Convert seconds to milliseconds
  }

  ngOnDestroy() {
    localStorage.removeItem('userData');
    this.router.navigate(['login']);
    clearTimeout(this.userActivityTimer);
  }
}
