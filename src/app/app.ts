import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Viewer } from "./components/viewer/viewer";
import { Editor } from "./components/editor/editor";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Viewer, Editor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('LarpDownEditor');
}
