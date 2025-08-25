import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-bar',
  standalone: false,
  templateUrl: './menu-bar.html',
  styleUrl: './menu-bar.css'
})
export class MenuBar {

  constructor() {
    // Initialization logic can go here
  }

  // Variable to save time
  hour: number = 0;
  hours: string = '-';
  minutes: string = '-';
  seconds: string = '-';
  ampm: string = '-';

  // Variable to save date
  day: number = 0;
  dayName: string = '';
  date: number = 0;
  month: number = 0;
  monthName: string = '';
  year: number = 0;

  ngOnInit() {
    this.updateClock();
  }

  digitalClock(){
    const date = new Date();

    this.date = date.getDate();
    this.month = date.getMonth();

    switch (this.month) {
      case 0:
        this.monthName = 'January';
        break;
      case 1:
        this.monthName = 'Febreuary';
        break;
      case 2:
        this.monthName = 'March';
        break;
      case 3:
        this.monthName = 'April';
        break;
      case 4:
        this.monthName = 'May';
        break;
      case 5:
        this.monthName = 'June';
        break;
      case 6:
        this.monthName = 'July';
        break;
      case 7:
        this.monthName = 'August';
        break;
      case 8:
        this.monthName = 'September';
        break;
      case 9:
        this.monthName = 'October';
        break;
      case 10:
        this.monthName = 'November';
        break;
      case 11:
        this.monthName = 'December';
        break;
      default:
        this.monthName = 'Unknown';
    }

    this.year = date.getFullYear();
    this.day = date.getDay();

    switch (this.day) {
      case 0:
        this.dayName = 'Sunday';
        break;
      case 1:
        this.dayName = 'Monday';
        break;
      case 2:
        this.dayName = 'Tuesday';
        break;
      case 3:
        this.dayName = 'Wednesday';
        break;
      case 4:
        this.dayName = 'Thursday';
        break;
      case 5:
        this.dayName = 'Friday';
        break;
      case 6:
        this.dayName = 'Saturday';
        break;
      default:
        this.dayName = 'Unknown';
    }

    this.hours = date.getHours().toString().padStart(2, '0');
    this.minutes = date.getMinutes().toString().padStart(2, '0');
    this.seconds = date.getSeconds().toString().padStart(2, '0');

    this.hour = date.getHours();
    this.ampm = this.hour >= 12 ? 'PM' : 'AM';
  }

  updateClock() {
    this.digitalClock();
    setTimeout(() => this.updateClock(), 1000);
  }

}
