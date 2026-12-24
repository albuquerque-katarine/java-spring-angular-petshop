import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Animais } from './animais/animais';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Animais],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
