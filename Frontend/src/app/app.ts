import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tutorial } from './components/tutorial/tutorial';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Tutorial],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Frontend');
}
