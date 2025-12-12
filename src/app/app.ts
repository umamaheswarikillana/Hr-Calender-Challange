import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [
    RouterOutlet,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatRadioModule
  ]
})
export class App {
  constructor(private router: Router) {
    console.log("App component loaded");
  }

  goToHr() {
    this.router.navigate(['/hr/dashboard']);
  }

  goToEmployee() {
    this.router.navigate(['/employee/list']);
  }
}
