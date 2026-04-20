import { Component } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {

  constructor(public auth: AuthService) {}

  logout() {
    this.auth.logout();
    location.href = '/';
  }
}