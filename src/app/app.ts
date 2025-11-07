import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfileCardComponent } from "./components/profile-card/profile-card.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProfileCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('display');
}
