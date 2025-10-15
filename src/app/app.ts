import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Vehicle } from './vehicle/vehicle';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Vehicle],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tabellproblem');
}
