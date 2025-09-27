import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsListComponent } from "./products-list-component/products-list-component";
import { RouterLink } from '@angular/router';
import { ClockComponenet } from './clock-componenet/clock-componenet';
import { Register } from "./register/register";
import { Auth } from './services/auth';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductsListComponent, RouterLink, ClockComponenet, Register],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('day4');
  public authentication = inject(Auth)
    showClock = true;

  toggleClock(): void {
    this.showClock = !this.showClock;
  }
  onLogOut(){ 
    this.authentication.logout()
  }
}
