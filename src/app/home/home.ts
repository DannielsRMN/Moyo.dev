import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  constructor() {}

  // Variable to profile the user
  name: string = 'MoyoDust';
  title: string = 'Intentar es algo que suelo hacer, triunfar no tanto.';

  // Variable to save the followers or steam stats
  followers: number = 250;
  games: number = 137;
  reviews: number = 15;

}
